import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import { SEO, SchemaGenerators } from "@hole/tailgrids-components";

export default function Mission() {
  return (
    <div className="min-h-screen">
      <SEO
        title="Our Mission | The HOLE Foundation"
        description="They're called public records because they already belong to the public. Learn about our mission to democratize government accountability with AI-powered transparency tools."
        canonical="https://theholefoundation.org/mission"
        keywords="government transparency mission, FOIA nonprofit mission, public records advocacy, transparency foundation values"
        ogImage="https://theholefoundation.org/og-mission.jpg"
        schema={SchemaGenerators.aboutPage(
          "Our Mission",
          "The HOLE Foundation's mission to democratize government accountability through AI-powered transparency tools",
          "https://theholefoundation.org/mission"
        )}
        siteName="The HOLE Foundation"
      />
      <Navigation />

      <div className="w-full bg-[#F4F4F2]">
        {/* Breadcrumbs */}
        <div className="max-w-[1440px] mx-auto px-8 pt-4">
          <Breadcrumbs items={[{ label: "Mission" }]} variant="light" />
        </div>

        {/* Hero Section */}
        <section className="w-full bg-[#F4F4F2] py-12 lg:py-16 border-b border-gray-200">
          <div className="max-w-[1440px] mx-auto px-8">
            <h1 className="font-agency text-h1 font-bold text-[#343753] mb-6">
              Our Mission
            </h1>
            <p className="font-muller text-h4 text-[#23263C] max-w-4xl">
              They're called <span className="text-brand-orange font-bold">public records</span> because
              they already belong to the public. That's you.
            </p>
          </div>
        </section>

        {/* Core Belief */}
        <section className="w-full bg-[#F4F4F2] py-12 lg:py-16 border-b border-gray-200">
          <div className="max-w-[1440px] mx-auto px-8">
            <div className="grid lg:grid-cols-2 gap-12">
              <div className="space-y-6">
                <h2 className="font-agency text-h2 font-bold text-[#343753]">
                  The Right to Know
                </h2>
                <div className="space-y-4 font-muller text-text-lg-custom text-[#23263C]">
                  <p>
                    Access to government records isn't a privilege—it's a right. The Freedom of
                    Information Act and state public records laws exist because a functioning
                    democracy requires an informed citizenry. When government operates in darkness,
                    accountability disappears.
                  </p>
                  <p>
                    Yet records custodians don't always see it that way. Sometimes they seem to
                    view their job as keeping records <em>out</em> of the public eye rather than
                    making them accessible. Laws designed to ensure transparency get weaponized
                    as barriers. Delays stretch into months. Fees become prohibitive. Exemptions
                    get stretched beyond recognition.
                  </p>
                  <p>
                    <span className="font-bold text-brand-orange">
                      People who have nothing to hide don't hide things.
                    </span>
                  </p>
                </div>
              </div>

              <div className="bg-white shadow-md border border-gray-100 rounded-lg p-8">
                <h3 className="font-agency text-h4 font-bold text-[#343753] mb-6">
                  What We Believe
                </h3>
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <span className="text-brand-orange text-xl mt-1">01</span>
                    <div>
                      <p className="font-muller font-bold text-[#343753]">
                        Transparency is foundational
                      </p>
                      <p className="font-muller text-sm text-[#23263C]">
                        The right to ask questions of the government—even and especially tough
                        questions—is one of the building blocks of a strong society.
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-brand-orange text-xl mt-1">02</span>
                    <div>
                      <p className="font-muller font-bold text-[#343753]">
                        Public means everyone
                      </p>
                      <p className="font-muller text-sm text-[#23263C]">
                        Not just journalists. Not just researchers. Not just those who can
                        afford lawyers. Everyone.
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-brand-orange text-xl mt-1">03</span>
                    <div>
                      <p className="font-muller font-bold text-[#343753]">
                        We don't back down
                      </p>
                      <p className="font-muller text-sm text-[#23263C]">
                        When agencies conceal records behind laws meant to make them accessible,
                        we know we're onto something—and we push harder.
                      </p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* What Makes Us Different */}
        <section className="w-full bg-[#F4F4F2] py-12 lg:py-16 border-b border-gray-200">
          <div className="max-w-[1440px] mx-auto px-8">
            <h2 className="font-agency text-h2 font-bold text-[#343753] mb-8">
              Not Another Secret Club
            </h2>

            <div className="grid lg:grid-cols-2 gap-8">
              <div className="bg-white shadow-md border border-gray-100 rounded-lg p-8 space-y-4">
                <h3 className="font-agency text-h4 font-bold text-[#343753]">
                  The Problem with "Public Records" Organizations
                </h3>
                <p className="font-muller text-text-md-custom text-[#23263C]">
                  Most organizations in the public records space operate like exclusive clubs.
                  Their tools and training are reserved for credentialed journalists. Their
                  resources sit behind paywalls or membership requirements. They've created
                  gatekeepers to access information about... gatekeeping.
                </p>
                <p className="font-muller text-text-md-custom text-[#23263C]">
                  We think that's an oxymoron.
                </p>
              </div>

              <div className="bg-white shadow-md border border-gray-100 rounded-lg p-8 space-y-4">
                <h3 className="font-agency text-h4 font-bold text-[#343753]">
                  Our Commitment
                </h3>
                <p className="font-muller text-text-md-custom text-[#23263C]">
                  We will never operate that way. Everything we build—every tool, every guide,
                  every piece of knowledge—is:
                </p>
                <ul className="space-y-2 font-muller text-text-md-custom text-[#23263C]">
                  <li className="flex items-center gap-2">
                    <span className="text-green-500">✓</span>
                    <span><strong>100% free</strong> — No subscriptions, no paywalls</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-green-500">✓</span>
                    <span><strong>Open source</strong> — All code publicly available</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-green-500">✓</span>
                    <span><strong>Accessible to everyone</strong> — Not just journalists</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-green-500">✓</span>
                    <span><strong>Forever</strong> — This isn't a phase, it's a principle</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Big Brother in Reverse */}
        <section className="w-full bg-[#F4F4F2] py-12 lg:py-16 border-b border-gray-200">
          <div className="max-w-[1440px] mx-auto px-8">
            <h2 className="font-agency text-h2 font-bold text-[#343753] mb-8">
              Big Brother in Reverse
            </h2>

            <div className="bg-white shadow-md border border-gray-100 rounded-lg p-8 space-y-6">
              <div className="space-y-6 font-muller text-text-lg-custom text-[#23263C]">
                <p>
                  For decades, we've worried about Big Brother—the idea of an all-seeing
                  government surveillance apparatus watching innocent civilians. That fear
                  was justified. But what if we flipped the script?
                </p>
                <p className="text-brand-orange font-bold text-h4">
                  What if we built Big Brother in reverse?
                </p>
                <p>
                  No one has seriously considered this before. But for the first time in
                  history, it's actually possible. Advanced AI gives us the power to create
                  systems that don't spy on citizens—but spy on powerful government
                  organizations to prevent them from taking advantage of the vulnerable.
                </p>
              </div>

              <div className="grid lg:grid-cols-3 gap-6 pt-6 border-t border-gray-200">
                <div className="space-y-3">
                  <h3 className="font-agency text-h5 font-bold text-[#343753]">
                    The Old Way
                  </h3>
                  <ul className="space-y-2 font-muller text-sm text-[#23263C]">
                    <li className="flex items-start gap-2">
                      <span className="text-red-500">✕</span>
                      <span>Request records one at a time</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-red-500">✕</span>
                      <span>Review documents manually</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-red-500">✕</span>
                      <span>Rely on human intuition to guess what to ask for</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-red-500">✕</span>
                      <span>React to scandals after the damage is done</span>
                    </li>
                  </ul>
                </div>

                <div className="space-y-3">
                  <h3 className="font-agency text-h5 font-bold text-[#343753]">
                    The New Way
                  </h3>
                  <ul className="space-y-2 font-muller text-sm text-[#23263C]">
                    <li className="flex items-start gap-2">
                      <span className="text-green-500">✓</span>
                      <span>AI-powered systematic record analysis</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-500">✓</span>
                      <span>Automated pattern detection across agencies</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-500">✓</span>
                      <span>Intelligent discovery of what questions to ask</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-green-500">✓</span>
                      <span>Root out bad actors before scandals break</span>
                    </li>
                  </ul>
                </div>

                <div className="space-y-3">
                  <h3 className="font-agency text-h5 font-bold text-[#343753]">
                    The Goal
                  </h3>
                  <ul className="space-y-2 font-muller text-sm text-[#23263C]">
                    <li className="flex items-start gap-2">
                      <span className="text-brand-orange">→</span>
                      <span>Protect the vulnerable from abuse of power</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-brand-orange">→</span>
                      <span>Advocate for change proactively</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-brand-orange">→</span>
                      <span>Make accountability automatic, not accidental</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-brand-orange">→</span>
                      <span>Level the playing field between citizens and power</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Where We're Going */}
        <section className="w-full bg-[#F4F4F2] py-12 lg:py-16">
          <div className="max-w-[1440px] mx-auto px-8">
            <h2 className="font-agency text-h2 font-bold text-[#343753] mb-8">
              Where We're Going
            </h2>

            <div className="bg-white shadow-md border border-gray-100 rounded-lg p-8 space-y-6">
              <div className="grid lg:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <h3 className="font-agency text-h4 font-bold text-[#343753]">
                    Right Now
                  </h3>
                  <p className="font-muller text-text-md-custom text-[#23263C]">
                    Our immediate focus is empowering you. We're building tools and resources
                    to help ordinary citizens navigate the public records landscape—the same
                    landscape that's been intentionally made difficult to navigate.
                  </p>
                  <p className="font-muller text-text-md-custom text-[#23263C]">
                    We want to show you how to get records of your own. Records about yourself.
                    Records about your community. Records that your government doesn't want you
                    to see.
                  </p>
                </div>

                <div className="space-y-4">
                  <h3 className="font-agency text-h4 font-bold text-[#343753]">
                    The Future
                  </h3>
                  <p className="font-muller text-text-md-custom text-[#23263C]">
                    In time, we'll deploy the AI-powered systems we're building to conduct
                    systematic oversight at scale. We'll publish what we find. We'll advocate
                    for change before there's a scandal and a lot of secrets to tell.
                  </p>
                  <p className="font-muller text-text-md-custom text-[#23263C]">
                    But right now, this isn't primarily a "tell all" site. It's a "show you how"
                    site. The power should be in your hands first.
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
