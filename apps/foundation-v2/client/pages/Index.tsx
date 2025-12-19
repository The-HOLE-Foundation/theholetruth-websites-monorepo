import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import NewNavigation from "@/components/NewNavigation";
import NewHero from "@/components/NewHero";
import CTA from "@/components/CTA";
import DonationWidget from "@/components/DonationWidget";
import Footer from "@/components/Footer";
import { SEO, SchemaGenerators } from "@hole/tailgrids-components";

export default function Index() {
  return (
    <div className="min-h-screen">
      <SEO
        title="The HOLE Foundation | AI for Government Transparency & Accountability"
        description="Nonprofit deploying AI to democratize government accountability. Free transparency tools that transform every citizen into an effective government watchdog."
        canonical="https://theholefoundation.org/"
        keywords="government transparency nonprofit, AI accountability, FOIA nonprofit, government oversight, transparency foundation, civic tech"
        ogImage="https://theholefoundation.org/og-home.jpg"
        schema={SchemaGenerators.organization()}
        siteName="The HOLE Foundation"
      />
      {/* Navigation */}
      <NewNavigation />

      {/* Hero Section */}
      <NewHero />

      {/* CTA Section */}
      <CTA />

      {/* Main Content - Sections 1 & 2 */}
      <div className="w-full bg-[#F4F4F2]">
        {/* Section 01: Our Mission & Vision */}
        <section
          id="section-01"
          className="w-full bg-[#F4F4F2] relative"
        >
          <div className="relative max-w-[1440px] mx-auto px-8 py-8 lg:py-16">
            <div className="mb-8 lg:mb-12">
              <h2 className="font-agency text-h2 font-bold text-[#343753]">
                <span className="text-brand-orange">01</span>
                <br className="lg:hidden" />
                <span className="lg:inline"> </span>Our Mission & Vision
              </h2>
            </div>

            {/* Mission and Vision Grid */}
            <div className="grid lg:grid-cols-2 gap-8 mb-8 lg:mb-12">
              <div className="bg-white rounded-lg p-6 shadow-md border border-gray-100 space-y-2">
                <h3 className="font-agency text-h3 font-bold text-[#343753]">
                  Our Mission
                </h3>
                <p className="font-martianmono text-text-md-custom text-[#23263C]">
                  The HOLE Foundation deploys artificial intelligence to
                  democratize government accountability. We build and freely
                  distribute AI-powered transparency tools that transform every
                  citizen into an effective government watchdog.
                </p>
                <h4 className="font-agency text-h4 font-bold text-[#343753]">
                  Core Mission Elements:
                </h4>
                <ul className="space-y-2 pl-6 font-martianmono text-text-md-custom text-[#23263C] list-disc">
                  <li>
                    Democratize Access: Make advanced transparency tools
                    available to every citizen
                  </li>
                  <li>
                    Deploy AI: Use cutting-edge artificial intelligence to level
                    the playing field
                  </li>
                  <li>
                    Build Infrastructure: Create systematic accountability
                    systems, not one-off tools
                  </li>
                  <li>
                    Educate Citizens: Teach AI literacy for democratic
                    participation
                  </li>
                </ul>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-md border border-gray-100 space-y-2">
                <h3 className="font-agency text-h3 font-bold text-[#343753]">
                  Our Vision
                </h3>
                <p className="font-martianmono text-text-md-custom text-[#23263C]">
                  We envision a democracy where artificial intelligence
                  eliminates the power imbalance between citizens and
                  institutions - where anyone with an internet connection can
                  expose corruption, track government spending, and enforce
                  accountability as effectively as major news organizations.
                </p>
                <h4 className="font-agency text-h4 font-bold text-[#343753]">
                  The Future We're Building:
                </h4>
                <ul className="space-y-2 pl-6 font-martianmono text-text-md-custom text-[#23263C] list-disc">
                  <li>
                    Every citizen equipped with AI tools that match
                    institutional capabilities
                  </li>
                  <li>
                    Government patterns detected in real-time through systematic
                    monitoring
                  </li>
                  <li>
                    Corruption prevented through predictive analytics, not
                    exposed after damage
                  </li>
                  <li>
                    Democratic participation measured in millions of citizen
                    investigators
                  </li>
                </ul>
              </div>
            </div>

            {/* Our Values */}
            <div className="space-y-6">
              <h3 className="font-agency text-h3 font-bold text-[#343753]">
                Our Values
              </h3>
              <div className="grid lg:grid-cols-3 gap-6">
                <div className="bg-white rounded-lg p-6 shadow-md border border-gray-100 space-y-2">
                  <h4 className="font-agency text-h4 font-bold text-[#343753]">
                    Radical Access
                  </h4>
                  <p className="text-brand-orange font-agency text-text-md-custom font-bold">
                    "If you're a citizen, you're qualified."
                  </p>
                  <ul className="space-y-1 pl-6 font-martianmono text-text-sm-custom text-[#23263C] list-disc">
                    <li>No credentials required, no gatekeeping tolerated</li>
                    <li>Every tool free and open source</li>
                    <li>Knowledge shared immediately and completely</li>
                    <li>Success measured by citizen empowerment</li>
                  </ul>
                </div>

                <div className="bg-white rounded-lg p-6 shadow-md border border-gray-100 space-y-2">
                  <h4 className="font-agency text-h4 font-bold text-[#343753]">
                    Technological Equity
                  </h4>
                  <p className="text-brand-orange font-agency text-text-md-custom font-bold">
                    "AI for the people, not just the powerful."
                  </p>
                  <ul className="space-y-1 pl-6 font-martianmono text-text-sm-custom text-[#23263C] list-disc">
                    <li>
                      The same AI that powers Fortune 500 companies should
                      empower individual citizens
                    </li>
                    <li>Advanced technology deployed for public good</li>
                    <li>Continuous innovation to maintain citizen advantage</li>
                    <li>Open source commitment ensures no vendor lock-in</li>
                  </ul>
                </div>

                <div className="bg-white rounded-lg p-6 shadow-md border border-gray-100 space-y-2">
                  <h4 className="font-agency text-h4 font-bold text-[#343753]">
                    Systematic Accountability
                  </h4>
                  <p className="text-brand-orange font-agency text-text-md-custom font-bold">
                    "We don't wait for scandals - we prevent them."
                  </p>
                  <ul className="space-y-1 pl-6 font-martianmono text-text-sm-custom text-[#23263C] list-disc">
                    <li>Continuous monitoring, not reactive investigations</li>
                    <li>Pattern detection at scale through AI</li>
                    <li>Predictive analytics to identify risk before harm</li>
                    <li>Infrastructure building, not just tool creation</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 02: Contact & Legal Information */}
        <section
          id="section-02"
          className="w-full bg-[#F4F4F2] border-t border-gray-200"
        >
          <div className="max-w-[1440px] mx-auto px-8 py-8 lg:py-16">
            <div className="mb-8 lg:mb-12">
              <h2 className="font-agency text-h2 font-bold text-[#343753]">
                <span className="text-brand-orange">02</span>
                <br className="lg:hidden" />
                <span className="lg:inline"> </span>Contact and Legal Information
              </h2>
            </div>

            {/* Contact Information */}
            <div className="bg-white rounded-lg p-6 shadow-md border border-gray-100 space-y-2 mb-8">
              <h3 className="font-agency text-h3 font-bold text-[#343753]">
                Contact Information
              </h3>
              <div className="space-y-4 font-martianmono text-text-md-custom text-[#23263C]">
                <div>
                  <p>The HOLE Foundation</p>
                  <p>Honest Oversight & Legal Ethics</p>
                  <p className="italic">
                    "Shining light in the holes where democracy goes dark"
                  </p>
                </div>
                <div>
                  <p>Headquarters:</p>
                  <p>300 Delaware Ave, Ste 210 PMB# 765</p>
                  <p>Wilmington, DE 19801</p>
                </div>
                <div>
                  <p>Contact:</p>
                  <ul className="pl-6 space-y-1">
                    <li>General: info@theholetruth.org</li>
                    <li>Founder: joe@theholetruth.org</li>
                    <li>Tips: tips@theholetruth.org</li>
                    <li>Phone: (302) 314-3354</li>
                    <li>Fax: (302) 202-2571</li>
                  </ul>
                </div>
                <div>
                  <p>Digital Presence:</p>
                  <ul className="pl-6 space-y-1">
                    <li>
                      Foundation:{" "}
                      <a
                        href="https://www.theholefoundation.org"
                        className="text-brand-orange hover:underline"
                      >
                        www.theholefoundation.org
                      </a>
                    </li>
                    <li>
                      Platform:{" "}
                      <a
                        href="https://www.theholetruth.org"
                        className="text-brand-orange hover:underline"
                      >
                        www.theholetruth.org
                      </a>
                    </li>
                    <li>
                      GitHub:{" "}
                      <a
                        href="https://www.github.com/The-HOLE-Foundation"
                        className="text-brand-orange hover:underline"
                      >
                        github.com/The-HOLE-Foundation
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Our Promise */}
            <div className="bg-white rounded-lg p-6 max-w-[672px] mx-auto shadow-md border border-gray-100">
              <h3 className="font-agency text-h3 font-bold text-[#343753] text-center mb-6">
                Our Promise to Citizens
              </h3>
              <div className="grid lg:grid-cols-2 gap-8">
                <div>
                  <p className="font-martianmono text-text-md-custom font-bold text-[#343753] mb-2">
                    We Will Always:
                  </p>
                  <ul className="space-y-1 pl-6 font-martianmono text-text-md-custom text-[#23263C] list-disc">
                    <li>Provide every tool completely free</li>
                    <li>Share all methods and code openly</li>
                    <li>Support any citizen seeking accountability</li>
                    <li>Fight institutional gatekeeping</li>
                    <li>Teach you to use AI as a tool for democracy</li>
                  </ul>
                </div>
                <div>
                  <p className="font-martianmono text-text-md-custom font-bold text-[#343753] mb-2">
                    We Will Never:
                  </p>
                  <ul className="space-y-1 pl-6 font-martianmono text-text-md-custom text-[#23263C] list-disc">
                    <li>Require credentials or qualifications</li>
                    <li>Create paid tiers or premium features</li>
                    <li>Restrict access to our tools</li>
                    <li>Keep our strategies secret</li>
                    <li>Compromise on transparency</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 03: About Us */}
        <section
          id="section-03"
          className="w-full bg-[#F4F4F2] border-t border-gray-200"
        >
          <div className="max-w-[1440px] mx-auto px-8 py-8 lg:py-16">
            <div className="mb-8 lg:mb-12">
              <h2 className="font-agency text-h2 font-bold text-[#343753]">
                <span className="text-brand-orange">03</span>
                <br className="lg:hidden" />
                <span className="lg:inline"> </span>About Us
              </h2>
            </div>

            {/* Legal Status and Organizational Transparency Grid */}
            <div className="grid lg:grid-cols-2 gap-8 mb-8">
              <div className="bg-white rounded-lg p-6 shadow-md border border-gray-100 space-y-2">
                <h3 className="font-agency text-h3 font-bold text-[#343753]">
                  Legal Status & Compliance
                </h3>
                <div className="space-y-4 font-martianmono text-text-md-custom text-[#23263C]">
                  <div>
                    <p>Corporate Structure:</p>
                    <ul className="pl-6 space-y-1">
                      <li>
                        Delaware Non-Stock Corporation (Filed: July 2, 2025)
                      </li>
                      <li>
                        IRS 501(c)(3) Private Foundation (Approved: August 12,
                        2025)
                      </li>
                      <li>EIN: 39-3010423</li>
                      <li>Annual Form 990-PF Required</li>
                    </ul>
                  </div>
                  <div>
                    <p>Governance:</p>
                    <ul className="pl-6 space-y-1">
                      <li>
                        Founder/Executive Director: Joseph T. Herrmann, M.D.
                      </li>
                      <li>
                        Director of Public Records & Compliance: Candace Storey
                      </li>
                      <li>Board of Directors: [In formation]</li>
                    </ul>
                  </div>
                  <div>
                    <p>Compliance Commitments:</p>
                    <ul className="pl-6 space-y-1">
                      <li>Full financial transparency</li>
                      <li>Annual impact reporting</li>
                      <li>Open board meetings</li>
                      <li>Published conflict of interest policy</li>
                    </ul>
                  </div>
                  <div>
                    <p>Legal Documents:</p>
                    <ul className="pl-6 space-y-1">
                      <li>
                        <a
                          href="/privacy"
                          className="text-brand-orange hover:underline"
                        >
                          Privacy Policy & Terms of Service
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg p-6 shadow-md border border-gray-100 space-y-2">
                <h3 className="font-agency text-h3 font-bold text-[#343753]">
                  Our Commitment to Transparency
                </h3>
                <div className="space-y-4 font-martianmono text-text-md-custom text-[#23263C]">
                  <p>
                    As an organization advocating for transparency in government,
                    we believe what we preach. We practice radical transparency in
                    our own operations and hold ourselves accountable to the same
                    standards we demand of institutions.
                  </p>
                  <div>
                    <p className="font-bold text-[#343753] mb-2">Guidestar Recognition:</p>
                    <p className="mb-2">
                      We are actively pursuing <strong>Candid Guidestar</strong>&reg;
                      recognition of transparency in our organization. This certification
                      demonstrates our commitment to these principles in action and
                      provides our donors, partners, and the public with verified
                      transparency about our operations, finances, and impact.
                    </p>
                  </div>
                  <div>
                    <p className="font-bold text-[#343753] mb-2">What This Means:</p>
                    <ul className="space-y-1 pl-6 list-disc">
                      <li>Public disclosure of our financials and governance</li>
                      <li>Independent verification of our organizational practices</li>
                      <li>Accountability to transparency standards we advocate for</li>
                      <li>Evidence that our values extend beyond rhetoric to reality</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Donation Widget */}
        <DonationWidget />

        {/* Footer */}
        <Footer />
      </div>
    </div>
  );
}
