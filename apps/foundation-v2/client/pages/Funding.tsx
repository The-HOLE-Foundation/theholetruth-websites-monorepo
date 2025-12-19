import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import { SEO, SchemaGenerators } from "@hole/tailgrids-components";

export default function Funding() {
  return (
    <div className="min-h-screen">
      <SEO
        title="How We're Funded | The HOLE Foundation"
        description="Building AI-powered accountability tools requires sustainable funding. Learn how we keep the lights on while keeping everything free for you—forever."
        canonical="https://theholefoundation.org/funding"
        keywords="nonprofit transparency funding, government accountability nonprofit donors, civic tech grants, open source funding"
        ogImage="https://theholefoundation.org/og-funding.jpg"
        schema={SchemaGenerators.aboutPage(
          "How We're Funded",
          "Learn about The HOLE Foundation's transparent funding model",
          "https://theholefoundation.org/funding"
        )}
        siteName="The HOLE Foundation"
      />
      <Navigation />

      <div className="w-full bg-[#F4F4F2]">
        {/* Breadcrumbs */}
        <div className="max-w-[1440px] mx-auto px-8 pt-4">
          <Breadcrumbs items={[{ label: "Funding" }]} variant="light" />
        </div>

        {/* Hero Section */}
        <section className="w-full bg-[#F4F4F2] py-12 lg:py-16 border-b border-gray-200">
          <div className="max-w-[1440px] mx-auto px-8">
            <h1 className="font-agency text-h1 font-bold text-[#343753] mb-6">
              How We're Funded
            </h1>
            <p className="font-muller text-h4 text-[#23263C] max-w-4xl">
              Building AI-powered accountability tools requires sustainable funding. Here's
              how we keep the lights on while keeping everything free for you—forever.
            </p>
          </div>
        </section>

        {/* Our Model */}
        <section className="w-full bg-[#F4F4F2] py-12 lg:py-16 border-b border-gray-200">
          <div className="max-w-[1440px] mx-auto px-8">
            <h2 className="font-agency text-h2 font-bold text-[#343753] mb-8">
              Our Funding Model
            </h2>

            <div className="grid lg:grid-cols-2 gap-8">
              <div className="bg-white shadow-md border border-gray-100 rounded-lg p-8 space-y-4">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                    <span className="text-green-600 text-2xl">✓</span>
                  </div>
                  <h3 className="font-agency text-h4 font-bold text-[#343753]">
                    What We Accept
                  </h3>
                </div>
                <ul className="space-y-3 font-muller text-text-md-custom text-[#23263C]">
                  <li className="flex items-start gap-3">
                    <span className="text-brand-orange font-bold mt-1">•</span>
                    <div>
                      <span className="font-bold">Democracy & civic tech grants</span>
                      <p className="text-sm text-[#23263C]/70">
                        From foundations investing in AI for accountability and government transparency
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-brand-orange font-bold mt-1">•</span>
                    <div>
                      <span className="font-bold">Individual donations</span>
                      <p className="text-sm text-[#23263C]/70">
                        From loyal visitors like you who believe in the mission
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-brand-orange font-bold mt-1">•</span>
                    <div>
                      <span className="font-bold">In-kind contributions</span>
                      <p className="text-sm text-[#23263C]/70">
                        Cloud credits, AI compute resources, pro-bono legal support
                      </p>
                    </div>
                  </li>
                </ul>
              </div>

              <div className="bg-white shadow-md border border-gray-100 rounded-lg p-8 space-y-4">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                    <span className="text-red-600 text-2xl">✕</span>
                  </div>
                  <h3 className="font-agency text-h4 font-bold text-[#343753]">
                    What We Don't Accept
                  </h3>
                </div>
                <ul className="space-y-3 font-muller text-text-md-custom text-[#23263C]">
                  <li className="flex items-start gap-3">
                    <span className="text-red-500 font-bold mt-1">•</span>
                    <div>
                      <span className="font-bold">Government funding</span>
                      <p className="text-sm text-[#23263C]/70">
                        We can't hold government accountable while taking their money
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-red-500 font-bold mt-1">•</span>
                    <div>
                      <span className="font-bold">Funding with strings attached</span>
                      <p className="text-sm text-[#23263C]/70">
                        No donation can influence what records we pursue or publish
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-red-500 font-bold mt-1">•</span>
                    <div>
                      <span className="font-bold">Anonymous large donations</span>
                      <p className="text-sm text-[#23263C]/70">
                        We practice the transparency we preach—major funders will be disclosed
                      </p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Our Funding Sources */}
        <section className="w-full bg-[#F4F4F2] py-12 lg:py-16 border-b border-gray-200">
          <div className="max-w-[1440px] mx-auto px-8">
            <h2 className="font-agency text-h2 font-bold text-[#343753] mb-8">
              Where Our Funding Comes From
            </h2>

            <div className="bg-white shadow-md border border-gray-100 rounded-lg p-8">
              <div className="grid lg:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 bg-brand-azure/10 rounded-lg flex items-center justify-center">
                      <span className="text-brand-azure text-2xl">1</span>
                    </div>
                    <h3 className="font-agency text-h4 font-bold text-[#343753]">
                      Democracy & Tech Grants
                    </h3>
                  </div>
                  <p className="font-muller text-text-md-custom text-[#23263C]">
                    Our primary funding comes from foundations focused on democracy, civic
                    technology, and government transparency. These organizations share our
                    vision of bringing advanced AI into the public records space to create
                    systemic accountability.
                  </p>
                  <p className="font-muller text-text-md-custom text-[#23263C]">
                    We actively pursue grants that align with our mission of building
                    "Big Brother in Reverse"—using technology to hold power accountable
                    rather than to surveil citizens.
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 bg-brand-orange/10 rounded-lg flex items-center justify-center">
                      <span className="text-brand-orange text-2xl">2</span>
                    </div>
                    <h3 className="font-agency text-h4 font-bold text-[#343753]">
                      Donations from Visitors Like You
                    </h3>
                  </div>
                  <p className="font-muller text-text-md-custom text-[#23263C]">
                    Individual donations from people who believe in our mission are essential
                    to our independence. When you donate, you're not just funding tools—you're
                    investing in a future where AI works for accountability, not surveillance.
                  </p>
                  <p className="font-muller text-text-md-custom text-[#23263C]">
                    Every contribution, regardless of size, helps us build the systems that
                    will protect the vulnerable and root out bad actors in government.
                  </p>
                </div>
              </div>

              <div className="mt-8 pt-8 border-t border-gray-200">
                <h3 className="font-agency text-h4 font-bold text-[#343753] mb-4">
                  What Your Support Enables
                </h3>
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div className="flex items-center gap-2 font-muller text-text-md-custom text-[#23263C]">
                    <span className="text-brand-orange">→</span>
                    <span>AI-powered document analysis tools</span>
                  </div>
                  <div className="flex items-center gap-2 font-muller text-text-md-custom text-[#23263C]">
                    <span className="text-brand-orange">→</span>
                    <span>Pattern detection across agencies</span>
                  </div>
                  <div className="flex items-center gap-2 font-muller text-text-md-custom text-[#23263C]">
                    <span className="text-brand-orange">→</span>
                    <span>Legal support for appeals</span>
                  </div>
                  <div className="flex items-center gap-2 font-muller text-text-md-custom text-[#23263C]">
                    <span className="text-brand-orange">→</span>
                    <span>Free educational resources</span>
                  </div>
                  <div className="flex items-center gap-2 font-muller text-text-md-custom text-[#23263C]">
                    <span className="text-brand-orange">→</span>
                    <span>Original investigative work</span>
                  </div>
                  <div className="flex items-center gap-2 font-muller text-text-md-custom text-[#23263C]">
                    <span className="text-brand-orange">→</span>
                    <span>Open source everything</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* The Promise */}
        <section className="w-full bg-[#F4F4F2] py-12 lg:py-16 border-b border-gray-200">
          <div className="max-w-[1440px] mx-auto px-8">
            <div className="bg-brand-orange/5 border border-brand-orange/20 rounded-lg p-8">
              <h2 className="font-agency text-h2 font-bold text-[#343753] mb-6">
                Our Promise
              </h2>
              <div className="grid lg:grid-cols-2 gap-8">
                <div className="space-y-4 font-muller text-text-lg-custom text-[#23263C]">
                  <p>
                    <strong>No matter how we're funded, our tools will always be free.</strong>
                  </p>
                  <p>
                    We didn't start this organization to build a business. We started it because
                    we believe everyone deserves access to their government's records, regardless
                    of their ability to pay.
                  </p>
                </div>
                <div className="space-y-4 font-muller text-text-lg-custom text-[#23263C]">
                  <p>
                    Funding allows us to build faster and reach more people. But even if we
                    never raise another dollar, we'll keep building. We'll keep making tools.
                    We'll keep them free.
                  </p>
                  <p className="font-bold text-brand-orange">
                    That's not a business decision. That's who we are.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Support Us */}
        <section className="w-full bg-[#F4F4F2] py-12 lg:py-16">
          <div className="max-w-[1440px] mx-auto px-8">
            <h2 className="font-agency text-h2 font-bold text-[#343753] mb-8">
              Support Our Work
            </h2>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white shadow-md border border-gray-100 rounded-lg p-6 space-y-4">
                <h3 className="font-agency text-h5 font-bold text-[#343753]">
                  Make a Donation
                </h3>
                <p className="font-muller text-sm text-[#23263C]">
                  Every dollar helps us build more tools and reach more people. All donations
                  to the HOLE Foundation are tax-deductible.
                </p>
                <a
                  href="#donate"
                  className="inline-block px-6 py-3 bg-brand-orange text-white font-muller font-bold rounded hover:bg-brand-orange/90 transition-colors"
                >
                  Donate Now
                </a>
                <p className="font-muller text-xs text-[#23263C]/60 italic">
                  Donation portal coming soon
                </p>
              </div>

              <div className="bg-white shadow-md border border-gray-100 rounded-lg p-6 space-y-4">
                <h3 className="font-agency text-h5 font-bold text-[#343753]">
                  Foundation Grants
                </h3>
                <p className="font-muller text-sm text-[#23263C]">
                  If you represent a foundation interested in supporting transparency, press
                  freedom, or civic technology, we'd love to connect.
                </p>
                <a
                  href="mailto:grants@theholefoundation.org"
                  className="inline-block px-6 py-3 bg-brand-azure text-white font-muller font-bold rounded hover:bg-brand-azure/90 transition-colors"
                >
                  Contact Us
                </a>
              </div>

              <div className="bg-white shadow-md border border-gray-100 rounded-lg p-6 space-y-4">
                <h3 className="font-agency text-h5 font-bold text-[#343753]">
                  Spread the Word
                </h3>
                <p className="font-muller text-sm text-[#23263C]">
                  Not everyone can give financially, and that's okay. Sharing our tools with
                  someone who needs them is just as valuable.
                </p>
                <a
                  href="/transparency-map"
                  className="inline-block px-6 py-3 border border-gray-300 text-[#343753] font-muller font-bold rounded hover:bg-gray-100 transition-colors"
                >
                  Explore Our Tools
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Practicing What We Preach */}
        <section className="w-full bg-gray-100 py-12 lg:py-16">
          <div className="max-w-[1440px] mx-auto px-8">
            <h2 className="font-agency text-h2 font-bold text-[#343753] mb-8 text-center">
              Practicing What We Preach
            </h2>

            <div className="max-w-4xl mx-auto">
              <div className="bg-white shadow-md border border-gray-100 rounded-lg p-8 space-y-6">
                <p className="font-muller text-text-lg-custom text-[#23263C]">
                  It wouldn't be fair to demand transparency from government while hiding
                  behind closed doors ourselves. We believe in practicing what we preach.
                </p>

                <div className="grid lg:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <h3 className="font-agency text-h4 font-bold text-[#343753]">
                      Candid Certification
                    </h3>
                    <p className="font-muller text-text-md-custom text-[#23263C]">
                      We are committed to obtaining <strong>Candid's Platinum Seal of
                      Transparency</strong>—the highest level of nonprofit verification available.
                      Candid (formerly GuideStar) is the leading organization that verifies
                      nonprofits and certifies they meet rigorous transparency standards.
                    </p>
                    <p className="font-muller text-text-md-custom text-[#23263C]">
                      This certification tells funders and donors that we're legitimate, accountable,
                      and not some fly-by-night operation trying to misuse grant money. We want you
                      to have that confidence.
                    </p>
                    <p className="font-muller text-sm text-[#23263C]/60 italic">
                      Candid certification in progress
                    </p>
                  </div>

                  <div className="space-y-4">
                    <h3 className="font-agency text-h4 font-bold text-[#343753]">
                      What We'll Publish
                    </h3>
                    <ul className="space-y-2 font-muller text-text-md-custom text-[#23263C]">
                      <li className="flex items-center gap-2">
                        <span className="text-brand-orange">→</span>
                        <span>Annual reports with full financials</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-brand-orange">→</span>
                        <span>IRS Form 990 filings</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-brand-orange">→</span>
                        <span>Major donor disclosures</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-brand-orange">→</span>
                        <span>Board meeting minutes</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-brand-orange">→</span>
                        <span>Grant applications and outcomes</span>
                      </li>
                    </ul>
                    <p className="font-muller text-sm text-[#23263C]/60 italic">
                      First annual report coming 2025
                    </p>
                  </div>
                </div>

                <div className="pt-6 border-t border-gray-200">
                  <p className="font-muller text-text-md-custom text-[#23263C] text-center">
                    <span className="font-bold text-brand-orange">The principle is simple:</span>{" "}
                    We can't ask others to be transparent if we're not willing to do it ourselves.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
}
