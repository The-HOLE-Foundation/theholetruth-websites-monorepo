import { Button, Alert, Card, DocumentCard, Badge, ClassificationStamp } from "@/components/design-system";

export default function DesignSystem() {
  return (
    <div className="min-h-screen bg-surface-DEFAULT">
      {/* Header */}
      <header className="bg-brand-martinique border-b border-surface-700 px-8 py-6">
        <div className="max-w-6xl mx-auto">
          <h1 className="font-agency text-4xl font-black text-white uppercase tracking-wide">
            Design System
          </h1>
          <p className="font-mono text-sm text-surface-300 mt-2">
            HOLE Foundation · Real Truth 1.03 · Secret Records Aesthetic
          </p>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-8 py-12 space-y-16">
        {/* Typography */}
        <section>
          <SectionHeader title="Typography" />
          <div className="grid gap-8 md:grid-cols-2">
            <div className="space-y-4">
              <h2 className="font-agency text-3xl font-black text-white uppercase">
                AgencyFB Heading
              </h2>
              <h3 className="font-agency text-2xl font-bold text-democracy-400 uppercase">
                Government Authority
              </h3>
              <h4 className="font-agency text-xl font-medium text-surface-300 uppercase tracking-wider">
                Official Communications
              </h4>
            </div>
            <div className="space-y-4">
              <p className="font-mono text-base text-brand-gray leading-relaxed">
                JetBrains Mono body text evokes declassified documents and typewriter records.
                This monospace aesthetic creates a sense of authenticity and official documentation.
              </p>
              <p className="font-mono text-sm text-surface-400 leading-relaxed">
                Smaller text for metadata, timestamps, and secondary information maintains
                the secret records feel while providing visual hierarchy.
              </p>
              <p className="font-muller text-base text-democracy-300">
                Muller Next provides modern contrast for accent text and callouts.
              </p>
            </div>
          </div>
        </section>

        {/* Classification Stamps */}
        <section>
          <SectionHeader title="Classification Stamps" />
          <div className="flex flex-wrap gap-6">
            <ClassificationStamp level="unclassified" />
            <ClassificationStamp level="confidential" />
            <ClassificationStamp level="secret" />
            <ClassificationStamp level="top-secret" />
          </div>
        </section>

        {/* Badges */}
        <section>
          <SectionHeader title="Badges" />
          <div className="space-y-6">
            <div className="flex flex-wrap gap-3">
              <Badge>Default</Badge>
              <Badge variant="classified">Classified</Badge>
              <Badge variant="top-secret">Top Secret</Badge>
              <Badge variant="confidential">Confidential</Badge>
              <Badge variant="unclassified">Unclassified</Badge>
              <Badge variant="foia">FOIA Request</Badge>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Badge size="sm">Small</Badge>
              <Badge size="md">Medium</Badge>
              <Badge size="lg">Large</Badge>
            </div>
          </div>
        </section>

        {/* Buttons */}
        <section>
          <SectionHeader title="Buttons" />
          <div className="space-y-6">
            <div className="flex flex-wrap gap-4">
              <Button variant="primary">Primary Action</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="classified">Classified</Button>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <Button size="sm">Small</Button>
              <Button size="md">Medium</Button>
              <Button size="lg">Large</Button>
            </div>
            <div className="flex flex-wrap gap-4">
              <Button disabled>Disabled</Button>
              <Button variant="classified" disabled>Restricted</Button>
            </div>
          </div>
        </section>

        {/* Alerts */}
        <section>
          <SectionHeader title="Alerts" />
          <div className="space-y-4">
            <Alert variant="info" title="Information Notice">
              This document contains information subject to Freedom of Information Act provisions.
            </Alert>
            <Alert variant="success" title="Request Approved">
              Your FOIA request has been processed. Documents are ready for download.
            </Alert>
            <Alert variant="warning" title="Processing Delay">
              Due to the volume of requests, processing may take 20+ business days.
            </Alert>
            <Alert variant="classified" title="Classified Material">
              Access restricted. Security clearance verification required before proceeding.
            </Alert>
            <Alert variant="redacted" title="Redacted Content">
              Portions of this document have been withheld pursuant to exemptions (b)(6) and (b)(7)(C).
            </Alert>
          </div>
        </section>

        {/* Cards */}
        <section>
          <SectionHeader title="Cards" />
          <div className="grid gap-6 md:grid-cols-2">
            <Card title="Standard Document" classification="Internal">
              <p>
                Standard card layout for general information display. Uses the dark theme
                with subtle borders and monospace body text.
              </p>
            </Card>
            <Card variant="classified" title="Classified Brief" classification="Secret">
              <p>
                Classified card variant with orange accent border and pulsing classification
                badge. Use for sensitive information displays.
              </p>
            </Card>
            <Card variant="dossier" title="Case Dossier" classification="Confidential">
              <p>
                Dossier variant with democracy blue accents. Suitable for case files,
                investigation summaries, and legal documentation.
              </p>
            </Card>
            <Card variant="redacted" title="Redacted File" classification="Restricted">
              <p>
                Redacted variant with red accents and dashed border. Indicates content
                that has been partially or fully withheld.
              </p>
            </Card>
          </div>
        </section>

        {/* Document Cards */}
        <section>
          <SectionHeader title="Document Cards" />
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <DocumentCard
              caseNumber="2024-FOIA-1847"
              date="Nov 15, 2024"
              subject="Police Misconduct Investigation Files"
              excerpt="Internal affairs investigation documents related to officer-involved shooting incident. Includes witness statements, forensic reports, and disciplinary findings."
              status="approved"
            />
            <DocumentCard
              caseNumber="2024-FOIA-1892"
              date="Nov 22, 2024"
              subject="City Council Communications"
              excerpt="Email correspondence between council members regarding proposed transparency ordinance. Multiple attachments include draft legislation."
              status="pending"
            />
            <DocumentCard
              caseNumber="2024-FOIA-1756"
              date="Oct 28, 2024"
              subject="Budget Allocation Records"
              excerpt="Departmental budget documents and expenditure reports for fiscal year 2024. Request partially denied due to ongoing procurement."
              status="denied"
            />
            <DocumentCard
              caseNumber="2024-FOIA-1634"
              date="Sep 12, 2024"
              subject="[REDACTED] Investigation"
              excerpt="████████████████ pursuant to ████████ exemption. ██████ ongoing investigation ████████████."
              status="redacted"
            />
          </div>
        </section>

        {/* Color Palette */}
        <section>
          <SectionHeader title="Color Palette" />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            <ColorSwatch name="Brand Orange" color="bg-brand-orange" hex="#F45F00" />
            <ColorSwatch name="Brand Dark" color="bg-brand-dark" hex="#18181B" />
            <ColorSwatch name="Martinique" color="bg-brand-martinique" hex="#3A3B47" />
            <ColorSwatch name="Surface" color="bg-surface-DEFAULT" hex="#172144" />
            <ColorSwatch name="Democracy 500" color="bg-democracy-500" hex="#757fd8" />
            <ColorSwatch name="Transparency" color="bg-transparency-500" hex="#6f9200" />
            <ColorSwatch name="AI Orange" color="bg-ai-500" hex="#f04d10" />
            <ColorSwatch name="Brand Gray" color="bg-brand-gray" hex="#E5E5E5" textDark />
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-brand-dark border-t border-surface-700 px-8 py-6 mt-16">
        <div className="max-w-6xl mx-auto text-center">
          <p className="font-mono text-xs text-surface-500 uppercase tracking-wider">
            The HOLE Foundation · Design System v2.0.0 · Secret Records Aesthetic
          </p>
        </div>
      </footer>
    </div>
  );
}

function SectionHeader({ title }: { title: string }) {
  return (
    <div className="mb-8 pb-4 border-b border-surface-700">
      <h2 className="font-agency text-2xl font-bold text-white uppercase tracking-wider">
        {title}
      </h2>
    </div>
  );
}

function ColorSwatch({ name, color, hex, textDark = false }: { name: string; color: string; hex: string; textDark?: boolean }) {
  return (
    <div className="rounded-lg overflow-hidden border border-surface-700">
      <div className={`h-20 ${color}`} />
      <div className="bg-brand-dark px-4 py-3">
        <p className="font-mono text-sm text-white">{name}</p>
        <p className="font-mono text-xs text-surface-400">{hex}</p>
      </div>
    </div>
  );
}
