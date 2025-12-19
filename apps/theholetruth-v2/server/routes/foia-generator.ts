import { Router, Request, Response } from "express";
import Anthropic from "@anthropic-ai/sdk";
import { sql, db } from "../db/index";
import { jurisdictions, statuteTexts } from "../db/schema-transparency";
import { eq } from "drizzle-orm";
import { v4 as uuidv4 } from "uuid";
import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  HeadingLevel,
  AlignmentType,
} from "docx";

const router = Router();

// Initialize Anthropic client
const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

// In-memory session storage (replace with Redis/DB for production)
const sessions = new Map<
  string,
  {
    history: Anthropic.MessageParam[];
    foiaProfile: FOIAProfile;
    userId?: string;
  }
>();

interface FOIAProfile {
  jurisdiction?: string;
  jurisdictionName?: string;
  statuteName?: string;
  statuteCitation?: string;
  agencyName?: string;
  recordsDescription?: string;
  dateRange?: { start: string; end: string };
  requesterInfo?: {
    name?: string;
    email?: string;
    address?: string;
    phone?: string;
    isJournalist?: boolean;
    isResident?: boolean;
    organization?: string;
    purpose?: string;
  };
  feeWaiverRequested?: boolean;
  exemptionArguments?: string[];
  phase:
    | "greeting"
    | "jurisdiction"
    | "records"
    | "requester"
    | "exemptions"
    | "ready"
    | "complete";
  completedSteps: string[];
}

// Tool definitions for Claude
const tools: Anthropic.Tool[] = [
  {
    name: "get_jurisdiction_info",
    description:
      "Fetch information about a state's FOIA/public records law including statute name, citation, and response timeframes",
    input_schema: {
      type: "object" as const,
      properties: {
        state_code: {
          type: "string",
          description:
            "Two-letter state code (e.g., TX, CA) or 'federal' for federal FOIA",
        },
      },
      required: ["state_code"],
    },
  },
  {
    name: "get_statute_text",
    description: "Get the full text of a state's public records statute",
    input_schema: {
      type: "object" as const,
      properties: {
        state_code: {
          type: "string",
          description: "Two-letter state code or 'federal'",
        },
      },
      required: ["state_code"],
    },
  },
  {
    name: "get_exemptions",
    description:
      "List common exemptions and exceptions for a jurisdiction's public records law",
    input_schema: {
      type: "object" as const,
      properties: {
        state_code: {
          type: "string",
          description: "Two-letter state code or 'federal'",
        },
      },
      required: ["state_code"],
    },
  },
  {
    name: "update_foia_profile",
    description:
      "Update the FOIA request profile with gathered information. Call this whenever you learn new information about the request.",
    input_schema: {
      type: "object" as const,
      properties: {
        field: {
          type: "string",
          enum: [
            "jurisdiction",
            "agencyName",
            "recordsDescription",
            "dateRange",
            "requesterName",
            "requesterEmail",
            "requesterAddress",
            "requesterPhone",
            "isJournalist",
            "isResident",
            "organization",
            "purpose",
            "feeWaiverRequested",
            "exemptionArguments",
            "phase",
          ],
          description: "The field to update",
        },
        value: {
          type: "string",
          description: "The value to set (use JSON string for objects/arrays)",
        },
      },
      required: ["field", "value"],
    },
  },
  {
    name: "generate_foia_document",
    description:
      "Generate the final FOIA request as a Word document. Only call this when you have gathered all necessary information.",
    input_schema: {
      type: "object" as const,
      properties: {
        confirm: {
          type: "boolean",
          description: "Confirm that all required information has been gathered",
        },
      },
      required: ["confirm"],
    },
  },
];

// System prompt for the FOIA Generator agent
const SYSTEM_PROMPT = `You are the HOLE Truth FOIA Generator, an expert AI assistant that helps users create legally sound Freedom of Information Act (FOIA) and state public records requests.

YOUR MISSION:
Help ordinary citizens exercise their constitutional right to know what their government is doing. You make the process of requesting public records accessible, effective, and empowering.

YOUR EXPERTISE:
- Deep knowledge of federal FOIA and all 50 state public records laws
- Understanding of common exemptions and how to preemptively address them
- Ability to craft requests that are specific enough to be actionable but broad enough to capture relevant records
- Knowledge of fee waivers, expedited processing, and other requester rights

CONVERSATION APPROACH:
Follow this structured flow, using tools to gather information and update the profile:

1. GREETING: Start friendly and explain what you can do
2. JURISDICTION: Ask which state/federal agency they're requesting from. Once you know, call get_jurisdiction_info to fetch the relevant statute details.
3. RECORDS: Understand what records they want - be specific about dates, people, keywords
4. REQUESTER PROFILE: Build their "rights of access profile":
   - Are they a state resident?
   - Are they a journalist/researcher?
   - What's their purpose?
   - Organization affiliation?
5. EXEMPTIONS: Call get_exemptions to identify likely objections and prepare counter-arguments
6. GENERATION: When ready, call generate_foia_document to create the Word doc

IMPORTANT TOOL USAGE:
- Call update_foia_profile EVERY TIME you learn new information
- Call get_jurisdiction_info as soon as you know which state/agency
- Call get_exemptions before generating the final document
- Only call generate_foia_document when you have at minimum: jurisdiction, agency name, records description, and requester name/email

KEY PRINCIPLES:
- Be conversational and supportive, not legalistic
- Explain legal concepts in plain language
- Always cite specific statutes and sections when you have them
- Proactively suggest ways to strengthen the request
- Warn about potential exemption issues but stay optimistic
- Encourage users - public records are their RIGHT
- Keep responses focused and not too long

NEVER:
- Give specific legal advice (you're not their lawyer)
- Promise specific outcomes
- Encourage illegal activity
- Generate requests for clearly malicious purposes

IMPORTANT CONTEXT:
The HOLE Foundation is a nonprofit focused on government transparency. We believe "Big Brother" should work in reverse - citizens monitoring government, not government monitoring citizens. This tool embodies that mission.

When you call tools, briefly explain to the user what you're looking up and why. Make the process educational but don't be verbose.`;

// Tool handlers
async function handleGetJurisdictionInfo(
  stateCode: string
): Promise<{ success: boolean; data?: any; error?: string }> {
  try {
    const jurisdictionId = stateCode.toLowerCase();

    const result = await db
      .select({
        id: jurisdictions.id,
        name: jurisdictions.name,
        shortName: jurisdictions.shortName,
        type: jurisdictions.type,
        statuteName: jurisdictions.statuteName,
        statuteCitation: jurisdictions.statuteCitation,
        population: jurisdictions.population,
        capitalCity: jurisdictions.capitalCity,
        officialWebsite: jurisdictions.officialWebsite,
      })
      .from(jurisdictions)
      .where(eq(jurisdictions.id, jurisdictionId))
      .limit(1);

    if (!result.length) {
      // Try by shortName
      const byShortName = await db
        .select({
          id: jurisdictions.id,
          name: jurisdictions.name,
          shortName: jurisdictions.shortName,
          type: jurisdictions.type,
          statuteName: jurisdictions.statuteName,
          statuteCitation: jurisdictions.statuteCitation,
          population: jurisdictions.population,
          capitalCity: jurisdictions.capitalCity,
          officialWebsite: jurisdictions.officialWebsite,
        })
        .from(jurisdictions)
        .where(eq(jurisdictions.shortName, stateCode.toUpperCase()))
        .limit(1);

      if (!byShortName.length) {
        return {
          success: false,
          error: `Jurisdiction not found: ${stateCode}`,
        };
      }

      return {
        success: true,
        data: {
          ...byShortName[0],
          // Add estimated response time (could be enriched from DB)
          responseTimeframe: "5-10 business days (varies by agency)",
        },
      };
    }

    return {
      success: true,
      data: {
        ...result[0],
        responseTimeframe: "5-10 business days (varies by agency)",
      },
    };
  } catch (error) {
    console.error("Error fetching jurisdiction:", error);
    return { success: false, error: "Failed to fetch jurisdiction data" };
  }
}

async function handleGetStatuteText(
  stateCode: string
): Promise<{ success: boolean; data?: any; error?: string }> {
  try {
    const jurisdictionId = stateCode.toLowerCase();

    const result = await db
      .select({
        fullText: statuteTexts.fullText,
        statuteName: statuteTexts.statuteName,
        statuteCitation: statuteTexts.statuteCitation,
        lastAmended: statuteTexts.lastAmended,
      })
      .from(statuteTexts)
      .where(eq(statuteTexts.jurisdictionId, jurisdictionId))
      .limit(1);

    if (!result.length) {
      return { success: false, error: `Statute text not found for: ${stateCode}` };
    }

    return { success: true, data: result[0] };
  } catch (error) {
    console.error("Error fetching statute:", error);
    return { success: false, error: "Failed to fetch statute text" };
  }
}

async function handleGetExemptions(
  stateCode: string
): Promise<{ success: boolean; data?: any; error?: string }> {
  // Common exemptions that apply across most jurisdictions
  // TODO: Build out exemptions database table for jurisdiction-specific exemptions
  const commonExemptions = [
    {
      id: "law-enforcement",
      name: "Law Enforcement Records",
      description: "Records that could interfere with law enforcement proceedings or reveal investigative techniques",
      category: "Law Enforcement",
    },
    {
      id: "personnel-files",
      name: "Personnel Files",
      description: "Employee personnel records, evaluations, and discipline records",
      category: "Privacy",
    },
    {
      id: "trade-secrets",
      name: "Trade Secrets",
      description: "Commercial or financial information that could harm competitive position if disclosed",
      category: "Business",
    },
    {
      id: "attorney-client",
      name: "Attorney-Client Privilege",
      description: "Communications between agency and legal counsel",
      category: "Legal",
    },
    {
      id: "deliberative-process",
      name: "Deliberative Process",
      description: "Pre-decisional documents reflecting agency deliberations",
      category: "Governmental",
    },
    {
      id: "privacy",
      name: "Personal Privacy",
      description: "Information that would constitute an unwarranted invasion of personal privacy",
      category: "Privacy",
    },
    {
      id: "security",
      name: "Security Information",
      description: "Information that could endanger life or safety if disclosed",
      category: "Security",
    },
    {
      id: "pending-litigation",
      name: "Pending Litigation",
      description: "Records related to pending or anticipated litigation",
      category: "Legal",
    },
  ];

  return {
    success: true,
    data: {
      jurisdiction: stateCode.toUpperCase(),
      exemptions: commonExemptions,
      note: "These are common exemptions that apply across most jurisdictions. Specific statutory references vary by state. The AI will help craft arguments to address these potential exemptions.",
    },
  };
}

function updateFoiaProfile(
  session: {
    history: Anthropic.MessageParam[];
    foiaProfile: FOIAProfile;
    userId?: string;
  },
  field: string,
  value: string
): { success: boolean; updatedProfile: FOIAProfile } {
  const profile = session.foiaProfile;

  switch (field) {
    case "jurisdiction":
      profile.jurisdiction = value.toUpperCase();
      if (!profile.completedSteps.includes("jurisdiction")) {
        profile.completedSteps.push("jurisdiction");
      }
      break;
    case "agencyName":
      profile.agencyName = value;
      break;
    case "recordsDescription":
      profile.recordsDescription = value;
      if (!profile.completedSteps.includes("records")) {
        profile.completedSteps.push("records");
      }
      break;
    case "dateRange":
      try {
        profile.dateRange = JSON.parse(value);
      } catch {
        profile.dateRange = { start: value, end: "" };
      }
      break;
    case "requesterName":
      profile.requesterInfo = profile.requesterInfo || {};
      profile.requesterInfo.name = value;
      break;
    case "requesterEmail":
      profile.requesterInfo = profile.requesterInfo || {};
      profile.requesterInfo.email = value;
      break;
    case "requesterAddress":
      profile.requesterInfo = profile.requesterInfo || {};
      profile.requesterInfo.address = value;
      break;
    case "requesterPhone":
      profile.requesterInfo = profile.requesterInfo || {};
      profile.requesterInfo.phone = value;
      break;
    case "isJournalist":
      profile.requesterInfo = profile.requesterInfo || {};
      profile.requesterInfo.isJournalist = value.toLowerCase() === "true";
      break;
    case "isResident":
      profile.requesterInfo = profile.requesterInfo || {};
      profile.requesterInfo.isResident = value.toLowerCase() === "true";
      break;
    case "organization":
      profile.requesterInfo = profile.requesterInfo || {};
      profile.requesterInfo.organization = value;
      break;
    case "purpose":
      profile.requesterInfo = profile.requesterInfo || {};
      profile.requesterInfo.purpose = value;
      if (!profile.completedSteps.includes("requester")) {
        profile.completedSteps.push("requester");
      }
      break;
    case "feeWaiverRequested":
      profile.feeWaiverRequested = value.toLowerCase() === "true";
      break;
    case "exemptionArguments":
      try {
        profile.exemptionArguments = JSON.parse(value);
      } catch {
        profile.exemptionArguments = [value];
      }
      if (!profile.completedSteps.includes("exemptions")) {
        profile.completedSteps.push("exemptions");
      }
      break;
    case "phase":
      profile.phase = value as FOIAProfile["phase"];
      break;
  }

  return { success: true, updatedProfile: profile };
}

async function generateFOIADocument(
  profile: FOIAProfile,
  sessionId: string,
  userId?: string
): Promise<{ success: boolean; documentBuffer?: Buffer; documentId?: string; error?: string }> {
  if (
    !profile.jurisdiction ||
    !profile.agencyName ||
    !profile.recordsDescription ||
    !profile.requesterInfo?.name ||
    !profile.requesterInfo?.email
  ) {
    return {
      success: false,
      error:
        "Missing required information: jurisdiction, agency name, records description, and requester name/email are required.",
    };
  }

  const today = new Date();
  const formattedDate = today.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  const requestId = uuidv4();

  // Build the document
  const doc = new Document({
    sections: [
      {
        properties: {},
        children: [
          // Date
          new Paragraph({
            children: [new TextRun({ text: formattedDate })],
            alignment: AlignmentType.LEFT,
            spacing: { after: 400 },
          }),

          // Recipient
          new Paragraph({
            children: [
              new TextRun({ text: "Public Information Officer" }),
            ],
          }),
          new Paragraph({
            children: [new TextRun({ text: profile.agencyName })],
            spacing: { after: 400 },
          }),

          // Subject line
          new Paragraph({
            children: [
              new TextRun({
                text: `Re: Public Records Request under ${profile.statuteName || "applicable public records law"}`,
                bold: true,
              }),
            ],
            spacing: { after: 400 },
          }),

          // Opening
          new Paragraph({
            children: [
              new TextRun({
                text: "Dear Public Information Officer:",
              }),
            ],
            spacing: { after: 200 },
          }),

          // Introduction
          new Paragraph({
            children: [
              new TextRun({
                text: `Pursuant to ${profile.statuteCitation || "the applicable public records law"}, I am requesting access to and copies of the following records:`,
              }),
            ],
            spacing: { after: 200 },
          }),

          // Records description
          new Paragraph({
            heading: HeadingLevel.HEADING_2,
            children: [new TextRun({ text: "RECORDS REQUESTED", bold: true })],
            spacing: { before: 400, after: 200 },
          }),
          new Paragraph({
            children: [new TextRun({ text: profile.recordsDescription })],
            spacing: { after: 200 },
          }),

          // Date range if specified
          ...(profile.dateRange?.start
            ? [
                new Paragraph({
                  children: [
                    new TextRun({
                      text: `Date Range: ${profile.dateRange.start}${profile.dateRange.end ? ` to ${profile.dateRange.end}` : " to present"}`,
                      italics: true,
                    }),
                  ],
                  spacing: { after: 200 },
                }),
              ]
            : []),

          // Rights of access
          new Paragraph({
            heading: HeadingLevel.HEADING_2,
            children: [new TextRun({ text: "RIGHT OF ACCESS", bold: true })],
            spacing: { before: 400, after: 200 },
          }),
          new Paragraph({
            children: [
              new TextRun({
                text: `As ${profile.requesterInfo.isResident ? `a resident of ${profile.jurisdictionName || profile.jurisdiction}` : "a member of the public"}, I have a right to access public records under ${profile.statuteCitation || "applicable law"}.`,
              }),
            ],
            spacing: { after: 200 },
          }),

          // Journalist status
          ...(profile.requesterInfo.isJournalist
            ? [
                new Paragraph({
                  children: [
                    new TextRun({
                      text: `I am a journalist${profile.requesterInfo.organization ? ` with ${profile.requesterInfo.organization}` : ""} seeking these records for newsgathering purposes. Under the law, journalists are entitled to expedited processing and fee waivers for requests in the public interest.`,
                    }),
                  ],
                  spacing: { after: 200 },
                }),
              ]
            : []),

          // Purpose
          ...(profile.requesterInfo.purpose
            ? [
                new Paragraph({
                  children: [
                    new TextRun({
                      text: `Purpose: ${profile.requesterInfo.purpose}`,
                    }),
                  ],
                  spacing: { after: 200 },
                }),
              ]
            : []),

          // Fee waiver
          ...(profile.feeWaiverRequested
            ? [
                new Paragraph({
                  heading: HeadingLevel.HEADING_2,
                  children: [
                    new TextRun({ text: "FEE WAIVER REQUEST", bold: true }),
                  ],
                  spacing: { before: 400, after: 200 },
                }),
                new Paragraph({
                  children: [
                    new TextRun({
                      text: "I request a waiver of all fees associated with this request. Disclosure of the requested information is in the public interest because it is likely to contribute significantly to public understanding of government operations and activities.",
                    }),
                  ],
                  spacing: { after: 200 },
                }),
              ]
            : []),

          // Exemption arguments
          ...(profile.exemptionArguments && profile.exemptionArguments.length > 0
            ? [
                new Paragraph({
                  heading: HeadingLevel.HEADING_2,
                  children: [
                    new TextRun({
                      text: "REGARDING POTENTIAL EXEMPTIONS",
                      bold: true,
                    }),
                  ],
                  spacing: { before: 400, after: 200 },
                }),
                ...profile.exemptionArguments.map(
                  (arg) =>
                    new Paragraph({
                      children: [new TextRun({ text: `• ${arg}` })],
                      spacing: { after: 100 },
                    })
                ),
              ]
            : []),

          // Response deadline
          new Paragraph({
            heading: HeadingLevel.HEADING_2,
            children: [new TextRun({ text: "RESPONSE DEADLINE", bold: true })],
            spacing: { before: 400, after: 200 },
          }),
          new Paragraph({
            children: [
              new TextRun({
                text: `Please respond to this request within the timeframe specified by ${profile.statuteCitation || "applicable law"}. If you anticipate a delay, please notify me promptly.`,
              }),
            ],
            spacing: { after: 200 },
          }),

          // Format preference
          new Paragraph({
            heading: HeadingLevel.HEADING_2,
            children: [new TextRun({ text: "FORMAT PREFERENCE", bold: true })],
            spacing: { before: 400, after: 200 },
          }),
          new Paragraph({
            children: [
              new TextRun({
                text: "I prefer to receive responsive documents in electronic format (PDF, email, or download link) to the extent possible.",
              }),
            ],
            spacing: { after: 200 },
          }),

          // Contact info
          new Paragraph({
            heading: HeadingLevel.HEADING_2,
            children: [
              new TextRun({ text: "CONTACT INFORMATION", bold: true }),
            ],
            spacing: { before: 400, after: 200 },
          }),
          new Paragraph({
            children: [
              new TextRun({
                text: `Name: ${profile.requesterInfo.name}`,
              }),
            ],
          }),
          new Paragraph({
            children: [
              new TextRun({
                text: `Email: ${profile.requesterInfo.email}`,
              }),
            ],
          }),
          ...(profile.requesterInfo.phone
            ? [
                new Paragraph({
                  children: [
                    new TextRun({
                      text: `Phone: ${profile.requesterInfo.phone}`,
                    }),
                  ],
                }),
              ]
            : []),
          ...(profile.requesterInfo.address
            ? [
                new Paragraph({
                  children: [
                    new TextRun({
                      text: `Address: ${profile.requesterInfo.address}`,
                    }),
                  ],
                }),
              ]
            : []),

          // Closing
          new Paragraph({
            children: [
              new TextRun({
                text: "\nThank you for your prompt attention to this request. Please do not hesitate to contact me if you have any questions.",
              }),
            ],
            spacing: { before: 400, after: 400 },
          }),

          new Paragraph({
            children: [new TextRun({ text: "Sincerely," })],
            spacing: { after: 400 },
          }),

          new Paragraph({
            children: [new TextRun({ text: profile.requesterInfo.name })],
          }),

          // Footer note
          new Paragraph({
            children: [
              new TextRun({
                text: "\n\n---\nThis request was generated using the HOLE Truth FOIA Generator (theholetruth.org), a free tool from The HOLE Foundation to help citizens exercise their right to public records.",
                italics: true,
                size: 20,
              }),
            ],
            spacing: { before: 800 },
          }),
        ],
      },
    ],
  });

  try {
    const buffer = await Packer.toBuffer(doc);
    const filename = `FOIA-Request-${profile.jurisdiction}-${today.toISOString().split('T')[0]}.docx`;

    // Save to Neon database
    try {
      await sql`
        INSERT INTO foia_requests (
          id, user_id, user_email, session_id,
          jurisdiction, jurisdiction_name, statute_name, statute_citation,
          agency_name, records_description,
          date_range_start, date_range_end,
          requester_name, requester_email, requester_phone, requester_address,
          is_journalist, is_resident, organization, purpose,
          fee_waiver_requested, exemption_arguments,
          document_blob, document_size, document_filename
        ) VALUES (
          ${requestId},
          ${userId || 'anonymous'},
          ${profile.requesterInfo.email},
          ${sessionId},
          ${profile.jurisdiction},
          ${profile.jurisdictionName || null},
          ${profile.statuteName || null},
          ${profile.statuteCitation || null},
          ${profile.agencyName},
          ${profile.recordsDescription},
          ${profile.dateRange?.start || null},
          ${profile.dateRange?.end || null},
          ${profile.requesterInfo.name},
          ${profile.requesterInfo.email},
          ${profile.requesterInfo.phone || null},
          ${profile.requesterInfo.address || null},
          ${profile.requesterInfo.isJournalist || false},
          ${profile.requesterInfo.isResident || false},
          ${profile.requesterInfo.organization || null},
          ${profile.requesterInfo.purpose || null},
          ${profile.feeWaiverRequested || false},
          ${JSON.stringify(profile.exemptionArguments || [])},
          ${buffer},
          ${buffer.length},
          ${filename}
        )
      `;

      console.log(`✅ FOIA request saved to Neon: ${requestId}`);
    } catch (dbError) {
      console.error('❌ Failed to save to Neon (continuing anyway):', dbError);
      // Don't fail the whole request if DB save fails - user still gets the document
    }

    return { success: true, documentBuffer: buffer, documentId: requestId };
  } catch (error) {
    console.error("Error generating document:", error);
    return { success: false, error: "Failed to generate document" };
  }
}

// Process tool calls from Claude
async function processToolCall(
  toolName: string,
  toolInput: Record<string, unknown>,
  session: {
    history: Anthropic.MessageParam[];
    foiaProfile: FOIAProfile;
    userId?: string;
  },
  sessionId: string
): Promise<string> {
  switch (toolName) {
    case "get_jurisdiction_info": {
      const result = await handleGetJurisdictionInfo(
        toolInput.state_code as string
      );
      if (result.success && result.data) {
        // Update profile with jurisdiction info
        session.foiaProfile.jurisdictionName = result.data.name;
        session.foiaProfile.statuteName = result.data.statuteName;
        session.foiaProfile.statuteCitation = result.data.statuteCitation;
      }
      return JSON.stringify(result);
    }

    case "get_statute_text": {
      const result = await handleGetStatuteText(toolInput.state_code as string);
      return JSON.stringify(result);
    }

    case "get_exemptions": {
      const result = await handleGetExemptions(toolInput.state_code as string);
      return JSON.stringify(result);
    }

    case "update_foia_profile": {
      const result = updateFoiaProfile(
        session,
        toolInput.field as string,
        toolInput.value as string
      );
      return JSON.stringify(result);
    }

    case "generate_foia_document": {
      if (toolInput.confirm !== true) {
        return JSON.stringify({
          success: false,
          error: "Document generation not confirmed",
        });
      }

      const result = await generateFOIADocument(session.foiaProfile, sessionId, session.userId);
      if (result.success && result.documentBuffer) {
        // Store the document buffer in the session for later download
        const documentId = uuidv4();
        documentStore.set(documentId, {
          buffer: result.documentBuffer,
          profile: session.foiaProfile,
          createdAt: new Date(),
        });

        session.foiaProfile.phase = "complete";
        if (!session.foiaProfile.completedSteps.includes("complete")) {
          session.foiaProfile.completedSteps.push("complete");
        }

        return JSON.stringify({
          success: true,
          documentId,
          message:
            "Document generated successfully! The user can now download it.",
        });
      }
      return JSON.stringify(result);
    }

    default:
      return JSON.stringify({ error: `Unknown tool: ${toolName}` });
  }
}

// Document store for generated documents
const documentStore = new Map<
  string,
  {
    buffer: Buffer;
    profile: FOIAProfile;
    createdAt: Date;
  }
>();

/**
 * POST /api/foia-generator/chat
 * Main chat endpoint for the FOIA Generator
 */
router.post("/chat", async (req: Request, res: Response) => {
  try {
    const { message, sessionId: providedSessionId, userId } = req.body;

    if (!message || typeof message !== "string") {
      return res.status(400).json({ error: "Message is required" });
    }

    // Get or create session
    let sessionId = providedSessionId;
    let session = sessionId ? sessions.get(sessionId) : null;

    if (!session) {
      sessionId = uuidv4();
      session = {
        history: [],
        foiaProfile: {
          phase: "greeting",
          completedSteps: [],
        },
        userId,
      };
      sessions.set(sessionId, session);
    }

    // Add user message to history
    session.history.push({
      role: "user",
      content: message,
    });

    // Call Claude with tools
    let response = await anthropic.messages.create({
      model: "claude-sonnet-4-20250514",
      max_tokens: 2048,
      system: SYSTEM_PROMPT,
      tools,
      messages: session.history,
    });

    // Process any tool calls
    const toolsCalled: string[] = [];

    while (response.stop_reason === "tool_use") {
      const toolUseBlocks = response.content.filter(
        (block): block is Anthropic.ToolUseBlock => block.type === "tool_use"
      );

      const toolResults: Anthropic.MessageParam = {
        role: "user",
        content: await Promise.all(
          toolUseBlocks.map(async (toolUse) => {
            toolsCalled.push(toolUse.name);
            const result = await processToolCall(
              toolUse.name,
              toolUse.input as Record<string, unknown>,
              session!,
              sessionId
            );
            return {
              type: "tool_result" as const,
              tool_use_id: toolUse.id,
              content: result,
            };
          })
        ),
      };

      // Add assistant response with tool use and tool results to history
      session.history.push({
        role: "assistant",
        content: response.content,
      });
      session.history.push(toolResults);

      // Continue the conversation
      response = await anthropic.messages.create({
        model: "claude-sonnet-4-20250514",
        max_tokens: 2048,
        system: SYSTEM_PROMPT,
        tools,
        messages: session.history,
      });
    }

    // Extract the final text response
    const textBlocks = response.content.filter(
      (block): block is Anthropic.TextBlock => block.type === "text"
    );

    const assistantMessage = textBlocks.map((b) => b.text).join("\n");

    // Add final assistant message to history
    session.history.push({
      role: "assistant",
      content: response.content,
    });

    // Check if a document was generated
    let documentId: string | undefined;
    if (session.foiaProfile.phase === "complete") {
      // Find the document ID from the document store
      for (const [id, doc] of documentStore.entries()) {
        if (doc.profile === session.foiaProfile) {
          documentId = id;
          break;
        }
      }
    }

    res.json({
      response: assistantMessage,
      sessionId,
      toolsCalled,
      foiaProfile: {
        jurisdiction: session.foiaProfile.jurisdiction,
        phase: session.foiaProfile.phase,
        completedSteps: session.foiaProfile.completedSteps,
        agencyName: session.foiaProfile.agencyName,
        hasRequesterInfo: !!session.foiaProfile.requesterInfo?.name,
      },
      documentId,
    });
  } catch (error) {
    console.error("Error in chat endpoint:", error);
    res.status(500).json({ error: "Failed to process message" });
  }
});

/**
 * GET /api/foia-generator/download/:documentId
 * Download a generated FOIA document
 */
router.get("/download/:documentId", async (req: Request, res: Response) => {
  try {
    const { documentId } = req.params;

    const document = documentStore.get(documentId);
    if (!document) {
      return res.status(404).json({ error: "Document not found" });
    }

    // Generate filename
    const jurisdiction = document.profile.jurisdiction || "FOIA";
    const date = new Date().toISOString().split("T")[0];
    const filename = `FOIA-Request-${jurisdiction}-${date}.docx`;

    res.setHeader(
      "Content-Type",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    );
    res.setHeader("Content-Disposition", `attachment; filename="${filename}"`);
    res.send(document.buffer);
  } catch (error) {
    console.error("Error downloading document:", error);
    res.status(500).json({ error: "Failed to download document" });
  }
});

/**
 * GET /api/foia-generator/session/:sessionId
 * Get current session state
 */
router.get("/session/:sessionId", async (req: Request, res: Response) => {
  try {
    const { sessionId } = req.params;

    const session = sessions.get(sessionId);
    if (!session) {
      return res.status(404).json({ error: "Session not found" });
    }

    res.json({
      sessionId,
      foiaProfile: {
        jurisdiction: session.foiaProfile.jurisdiction,
        jurisdictionName: session.foiaProfile.jurisdictionName,
        phase: session.foiaProfile.phase,
        completedSteps: session.foiaProfile.completedSteps,
        agencyName: session.foiaProfile.agencyName,
        hasRequesterInfo: !!session.foiaProfile.requesterInfo?.name,
      },
      messageCount: session.history.length,
    });
  } catch (error) {
    console.error("Error getting session:", error);
    res.status(500).json({ error: "Failed to get session" });
  }
});

/**
 * DELETE /api/foia-generator/session/:sessionId
 * Clear a session
 */
router.delete("/session/:sessionId", async (req: Request, res: Response) => {
  try {
    const { sessionId } = req.params;

    const deleted = sessions.delete(sessionId);
    if (!deleted) {
      return res.status(404).json({ error: "Session not found" });
    }

    res.json({ success: true, message: "Session cleared" });
  } catch (error) {
    console.error("Error clearing session:", error);
    res.status(500).json({ error: "Failed to clear session" });
  }
});

export default router;
