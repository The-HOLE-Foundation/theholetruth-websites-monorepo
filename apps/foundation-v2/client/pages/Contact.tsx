import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";
import { SEO, SchemaGenerators } from "@hole/tailgrids-components";

export default function Contact() {
  return (
    <div className="min-h-screen">
      <SEO
        title="Contact Us | The HOLE Foundation"
        description="Get in touch with The HOLE Foundation. Questions about our tools, partnership inquiries, or support requests—we're here to help."
        canonical="https://theholefoundation.org/contact"
        keywords="contact HOLE Foundation, FOIA support, transparency tools help, nonprofit contact"
        ogImage="https://theholefoundation.org/og-contact.jpg"
        schema={SchemaGenerators.organization()}
        siteName="The HOLE Foundation"
      />
      <Navigation />

      <div className="w-full bg-[#F4F4F2]">
        {/* Breadcrumbs */}
        <div className="max-w-[1440px] mx-auto px-8 pt-4">
          <Breadcrumbs items={[{ label: "Contact" }]} variant="light" />
        </div>

        {/* Hero Section */}
        <section className="w-full bg-[#F4F4F2] py-12 lg:py-16 border-b border-gray-200">
          <div className="max-w-[1440px] mx-auto px-8">
            <h1 className="font-agency text-h1 font-bold text-[#343753] mb-6">
              Get in Touch
            </h1>
            <p className="font-muller text-h4 text-[#23263C] max-w-4xl">
              Have questions about our tools, partnership inquiries, or need support?
              We're here to help.
            </p>
          </div>
        </section>

        {/* Contact Methods */}
        <section className="w-full bg-[#F4F4F2] py-12 lg:py-16">
          <div className="max-w-[1440px] mx-auto px-8">
            <div className="grid lg:grid-cols-2 gap-12">
              {/* Contact Info */}
              <div className="space-y-8">
                <div>
                  <h2 className="font-agency text-h2 font-bold text-[#343753] mb-8">
                    Contact Information
                  </h2>

                  <div className="space-y-6">
                    {/* Email */}
                    <div className="bg-white shadow-md border border-gray-100 rounded-lg p-6">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 bg-brand-orange/10 rounded-lg flex items-center justify-center flex-shrink-0">
                          <svg className="w-6 h-6 text-brand-orange" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                          </svg>
                        </div>
                        <div>
                          <h3 className="font-agency text-h5 font-bold text-[#343753] mb-2">
                            Email
                          </h3>
                          <p className="font-muller text-text-md-custom text-[#23263C] mb-2">
                            For general inquiries, support, and partnership opportunities:
                          </p>
                          <a
                            href="mailto:contact@theholefoundation.org"
                            className="font-muller text-text-md-custom text-brand-orange font-bold hover:underline"
                          >
                            contact@theholefoundation.org
                          </a>
                        </div>
                      </div>
                    </div>

                    {/* GitHub */}
                    <div className="bg-white shadow-md border border-gray-100 rounded-lg p-6">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 bg-brand-orange/10 rounded-lg flex items-center justify-center flex-shrink-0">
                          <svg className="w-6 h-6 text-brand-orange" fill="currentColor" viewBox="0 0 24 24">
                            <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                          </svg>
                        </div>
                        <div>
                          <h3 className="font-agency text-h5 font-bold text-[#343753] mb-2">
                            Open Source
                          </h3>
                          <p className="font-muller text-text-md-custom text-[#23263C] mb-2">
                            Our code is open source. Report bugs, contribute, or follow development:
                          </p>
                          <a
                            href="https://github.com/The-HOLE-Foundation"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="font-muller text-text-md-custom text-brand-orange font-bold hover:underline"
                          >
                            github.com/The-HOLE-Foundation
                          </a>
                        </div>
                      </div>
                    </div>

                    {/* Physical Address (if applicable) */}
                    <div className="bg-white shadow-md border border-gray-100 rounded-lg p-6">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 bg-brand-orange/10 rounded-lg flex items-center justify-center flex-shrink-0">
                          <svg className="w-6 h-6 text-brand-orange" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                          </svg>
                        </div>
                        <div>
                          <h3 className="font-agency text-h5 font-bold text-[#343753] mb-2">
                            Location
                          </h3>
                          <p className="font-muller text-text-md-custom text-[#23263C]">
                            Remote-first organization
                            <br />
                            Based in the United States
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Links & Info */}
              <div className="space-y-8">
                <div>
                  <h2 className="font-agency text-h2 font-bold text-[#343753] mb-8">
                    How Can We Help?
                  </h2>

                  <div className="space-y-6">
                    {/* Tool Support */}
                    <div className="bg-white shadow-md border border-gray-100 rounded-lg p-6">
                      <h3 className="font-agency text-h4 font-bold text-[#343753] mb-4">
                        Need Help with Our Tools?
                      </h3>
                      <p className="font-muller text-text-md-custom text-[#23263C] mb-4">
                        If you're having trouble with the FOIA Generator, Transparency Map, or any of our tools:
                      </p>
                      <ul className="space-y-2 font-muller text-text-md-custom text-[#23263C] list-disc pl-5">
                        <li>Check the FAQ section on each tool's page</li>
                        <li>Report bugs on our GitHub repository</li>
                        <li>Email us with your question or issue</li>
                      </ul>
                    </div>

                    {/* Partnerships */}
                    <div className="bg-white shadow-md border border-gray-100 rounded-lg p-6">
                      <h3 className="font-agency text-h4 font-bold text-[#343753] mb-4">
                        Partnership Inquiries
                      </h3>
                      <p className="font-muller text-text-md-custom text-[#23263C] mb-4">
                        Interested in collaborating, integrating our tools, or supporting our mission?
                      </p>
                      <p className="font-muller text-text-md-custom text-[#23263C]">
                        Email us at{" "}
                        <a
                          href="mailto:contact@theholefoundation.org"
                          className="text-brand-orange font-bold hover:underline"
                        >
                          contact@theholefoundation.org
                        </a>
                        {" "}with "Partnership" in the subject line.
                      </p>
                    </div>

                    {/* Media */}
                    <div className="bg-white shadow-md border border-gray-100 rounded-lg p-6">
                      <h3 className="font-agency text-h4 font-bold text-[#343753] mb-4">
                        Media & Press
                      </h3>
                      <p className="font-muller text-text-md-custom text-[#23263C]">
                        For press inquiries, interviews, or media kits, please email{" "}
                        <a
                          href="mailto:contact@theholefoundation.org"
                          className="text-brand-orange font-bold hover:underline"
                        >
                          contact@theholefoundation.org
                        </a>
                        {" "}with "Media" in the subject line.
                      </p>
                    </div>

                    {/* Tools Link */}
                    <div className="bg-brand-orange/10 border border-brand-orange/30 rounded-lg p-6">
                      <h3 className="font-agency text-h4 font-bold text-[#343753] mb-4">
                        Try Our Tools
                      </h3>
                      <p className="font-muller text-text-md-custom text-[#23263C] mb-4">
                        Ready to file a FOIA request or explore transparency laws?
                      </p>
                      <a
                        href="https://theholetruth.org"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block px-6 py-3 bg-brand-orange text-white font-muller font-bold rounded hover:bg-brand-orange/90 transition-colors"
                      >
                        Visit TheHoleTruth.org
                      </a>
                    </div>
                  </div>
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
