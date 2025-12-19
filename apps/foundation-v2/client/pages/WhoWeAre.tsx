import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import { SEO, SchemaGenerators } from "@hole/tailgrids-components";

export default function WhoWeAre() {
  return (
    <div className="min-h-screen">
      <SEO
        title="Who We Are | The HOLE Foundation"
        description="A nonprofit startup born from frustration with bureaucracy. Learn about our team and why we're building AI-powered tools to democratize government accountability."
        canonical="https://theholefoundation.org/who-we-are"
        keywords="HOLE Foundation team, government transparency nonprofit team, FOIA organization leadership"
        ogImage="https://theholefoundation.org/og-who-we-are.jpg"
        schema={SchemaGenerators.aboutPage(
          "Who We Are",
          "Meet the HOLE Foundation team building AI-powered transparency tools",
          "https://theholefoundation.org/who-we-are"
        )}
        siteName="The HOLE Foundation"
      />
      <Navigation />

      <div className="w-full bg-[#F4F4F2]">
        {/* Breadcrumbs */}
        <div className="max-w-[1440px] mx-auto px-8 pt-4">
          <Breadcrumbs items={[{ label: "Who We Are" }]} variant="light" />
        </div>

        {/* Hero Section */}
        <section className="w-full bg-[#F4F4F2] py-12 lg:py-16 border-b border-gray-200">
          <div className="max-w-[1440px] mx-auto px-8">
            <h1 className="font-agency text-h1 font-bold text-[#343753] mb-6">
              Who We Are
            </h1>
            <p className="font-muller text-h4 text-[#23263C] max-w-4xl">
              A small nonprofit startup born from lived experience with the maze of
              bureaucracy standing between the public and their records.
            </p>
          </div>
        </section>

        {/* Origin Story */}
        <section className="w-full bg-[#F4F4F2] py-12 lg:py-16 border-b border-gray-200">
          <div className="max-w-[1440px] mx-auto px-8">
            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-6">
                <h2 className="font-agency text-h2 font-bold text-[#343753]">
                  Why We Started
                </h2>
                <div className="space-y-4 font-muller text-text-lg-custom text-[#23263C]">
                  <p>
                    The HOLE Foundation wasn't born in a boardroom or an academic institution.
                    It was born from frustration—the kind of frustration that comes from
                    experiencing firsthand how difficult it can be to access information that,
                    by law, already belongs to you.
                  </p>
                  <p>
                    We looked around for help and found that the existing organizations in this
                    space seemed designed for a small group of credentialed journalists. Like a
                    secret club for public records. We thought that was absurd—if the records are
                    public, why should the tools to access them be private?
                  </p>
                  <p>
                    So we built our own. And we made them free for everyone.
                  </p>
                </div>
              </div>

              <div className="bg-white shadow-md border border-gray-100 rounded-lg p-6">
                <h3 className="font-agency text-h5 font-bold text-[#343753] mb-4">
                  At a Glance
                </h3>
                <ul className="space-y-3 font-muller text-sm text-[#23263C]">
                  <li className="flex items-start gap-2">
                    <span className="text-brand-orange font-bold">Type:</span>
                    <span>501(c)(3) Nonprofit</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-brand-orange font-bold">Founded:</span>
                    <span>2024</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-brand-orange font-bold">Focus:</span>
                    <span>Government transparency & public records access</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-brand-orange font-bold">Model:</span>
                    <span>100% free, open source tools</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Founder Section */}
        <section className="w-full bg-[#F4F4F2] py-12 lg:py-16 border-b border-gray-200">
          <div className="max-w-[1440px] mx-auto px-8">
            <h2 className="font-agency text-h2 font-bold text-[#343753] mb-8">
              Leadership
            </h2>

            <div className="bg-white shadow-md border border-gray-100 rounded-lg overflow-hidden">
              <div className="grid lg:grid-cols-3">
                {/* Photo placeholder */}
                <div className="bg-gray-200 h-64 lg:h-auto flex items-center justify-center">
                  <div className="text-center p-8">
                    <div className="w-32 h-32 bg-gray-300 rounded-full mx-auto mb-4 flex items-center justify-center">
                      <span className="text-gray-500 font-agency text-4xl">JTH</span>
                    </div>
                    <p className="text-gray-500 font-muller text-sm italic">Photo coming soon</p>
                  </div>
                </div>

                {/* Bio */}
                <div className="lg:col-span-2 p-8 space-y-4">
                  <div>
                    <h3 className="font-agency text-h3 font-bold text-[#343753]">
                      Joseph T. Herrmann, M.D.
                    </h3>
                    <p className="font-muller text-brand-orange font-medium">
                      Founder & Executive Director
                    </p>
                  </div>

                  <div className="space-y-4 font-muller text-text-md-custom text-[#23263C]">
                    <p>
                      Before founding the HOLE Foundation, Dr. Herrmann worked as a frontline
                      healthcare worker in El Paso, Texas. It was there—on the border, in one
                      of America's most overlooked corners—that he saw up close what corrupt
                      government looks like in America today.
                    </p>
                    <p>
                      "I saw things I thought only happened in 'other' countries," Dr. Herrmann
                      recalls. "The kind of government behavior we like to pretend doesn't exist
                      here. But it does. It's happening right now, in communities across the
                      United States."
                    </p>
                    <p>
                      That experience—witnessing the gap between how government is supposed to
                      work and how it actually works—drove him to action. If accountability
                      requires transparency, and transparency requires access to records, then
                      someone needed to make that access possible for everyone.
                    </p>
                    <p>
                      No one else was doing it. So he did.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="w-full bg-[#F4F4F2] py-12 lg:py-16">
          <div className="max-w-[1440px] mx-auto px-8">
            <h2 className="font-agency text-h2 font-bold text-[#343753] mb-8">
              Our Values
            </h2>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white shadow-md border border-gray-100 rounded-lg p-6 space-y-3">
                <div className="w-12 h-12 bg-brand-orange/10 rounded-lg flex items-center justify-center">
                  <span className="text-brand-orange text-2xl font-bold">1</span>
                </div>
                <h3 className="font-agency text-h5 font-bold text-[#343753]">
                  Radical Accessibility
                </h3>
                <p className="font-muller text-sm text-[#23263C]">
                  If it's not accessible to everyone, it's not really public. We build for
                  the person who's never filed a FOIA request, not the journalist who files
                  hundreds.
                </p>
              </div>

              <div className="bg-white shadow-md border border-gray-100 rounded-lg p-6 space-y-3">
                <div className="w-12 h-12 bg-brand-orange/10 rounded-lg flex items-center justify-center">
                  <span className="text-brand-orange text-2xl font-bold">2</span>
                </div>
                <h3 className="font-agency text-h5 font-bold text-[#343753]">
                  Lived Experience
                </h3>
                <p className="font-muller text-sm text-[#23263C]">
                  We're not academics theorizing about transparency. We've been in the
                  trenches, fighting for records, experiencing the bureaucratic maze
                  firsthand.
                </p>
              </div>

              <div className="bg-white shadow-md border border-gray-100 rounded-lg p-6 space-y-3">
                <div className="w-12 h-12 bg-brand-orange/10 rounded-lg flex items-center justify-center">
                  <span className="text-brand-orange text-2xl font-bold">3</span>
                </div>
                <h3 className="font-agency text-h5 font-bold text-[#343753]">
                  Persistence
                </h3>
                <p className="font-muller text-sm text-[#23263C]">
                  When we hit walls, we don't retreat. Resistance often signals we're
                  onto something important. We appeal. We litigate. We don't give up.
                </p>
              </div>

              <div className="bg-white shadow-md border border-gray-100 rounded-lg p-6 space-y-3">
                <div className="w-12 h-12 bg-brand-orange/10 rounded-lg flex items-center justify-center">
                  <span className="text-brand-orange text-2xl font-bold">4</span>
                </div>
                <h3 className="font-agency text-h5 font-bold text-[#343753]">
                  Open Source Everything
                </h3>
                <p className="font-muller text-sm text-[#23263C]">
                  Our code, our knowledge, our tools—all of it is open. We believe in
                  building in public and sharing everything we learn.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
}
