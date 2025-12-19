import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";

export default function TermsOfService() {
  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <Navigation />

      {/* Main Content */}
      <div className="w-full bg-[#F4F4F2]">
        {/* Terms of Service Section */}
        <section
          id="terms"
          className="w-full bg-[#F4F4F2] border-gray-200"
        >
          <div className="max-w-[1440px] mx-auto px-8 pt-4">
            <Breadcrumbs
              items={[{ label: "Terms of Service" }]}
              variant="light"
            />
          </div>

          <div className="max-w-[1440px] mx-auto px-8 py-8 lg:py-8 lg:pb-[120px]">
            {/* Terms of Service */}
            <div>
              <h2 className="font-agency text-h2 font-bold text-[#343753] mb-8">
                Terms of Service
              </h2>

              <div className="space-y-6 font-martianmono text-text-lg-custom text-[#343753]">
                <div>
                  <h3 className="font-agency text-h5 text-[#343753] mb-4">
                    Acceptance of Terms
                  </h3>
                  <p>
                    By accessing and using the HOLE Foundation's website and
                    tools, you accept and agree to be bound by the terms and
                    provision of this agreement. If you do not agree to abide by
                    the above, please do not use this service.
                  </p>
                </div>

                <div>
                  <h3 className="font-agency text-h5 text-[#343753] mb-4">
                    License & Usage Rights
                  </h3>
                  <p>
                    The HOLE Foundation grants you a limited, non-exclusive,
                    non-transferable license to use our tools and content for
                    lawful purposes. You may not:
                  </p>
                  <ul className="list-disc pl-6 space-y-2 mt-4">
                    <li>
                      Reverse engineer, decompile, or disassemble any software
                    </li>
                    <li>
                      Use automated tools to scrape or extract data without
                      permission
                    </li>
                    <li>Attempt to gain unauthorized access to our systems</li>
                    <li>
                      Use our tools for illegal purposes or to interfere with
                      government operations
                    </li>
                    <li>
                      Modify, reproduce, or redistribute our content without
                      permission
                    </li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-agency text-h5 text-[#343753] mb-4">
                    Intellectual Property
                  </h3>
                  <p>
                    All content, software, and materials on our platform are the
                    property of the HOLE Foundation or our licensors. This
                    includes text, graphics, logos, images, audio clips, and
                    source code. They are protected by international copyright
                    laws.
                  </p>
                  <p className="mt-4">
                    Much of our software is open source and available under
                    applicable open source licenses. Please review the specific
                    license terms for each project.
                  </p>
                </div>

                <div>
                  <h3 className="font-agency text-h5 text-[#343753] mb-4">
                    User-Generated Content
                  </h3>
                  <p>
                    When you submit FOIA requests, feedback, or other content
                    through our platform, you grant the HOLE Foundation a
                    worldwide, non-exclusive license to use, copy, modify, and
                    publish this content as part of our research and platform
                    operations.
                  </p>
                  <p className="mt-4">
                    This does not grant us rights to any personal information
                    you may include, which is governed by our Privacy Policy.
                  </p>
                </div>

                <div>
                  <h3 className="font-agency text-h5 text-[#343753] mb-4">
                    Disclaimer of Warranties
                  </h3>
                  <p>
                    Our platform is provided on an "as is" and "as available"
                    basis. We make no warranties, express or implied, regarding:
                  </p>
                  <ul className="list-disc pl-6 space-y-2 mt-4">
                    <li>
                      The accuracy, completeness, or reliability of any
                      information
                    </li>
                    <li>That the platform will meet your requirements</li>
                    <li>
                      That the platform will be uninterrupted or error-free
                    </li>
                    <li>That defects will be corrected</li>
                  </ul>
                  <p className="mt-4">
                    <strong>Important Legal Notice:</strong> We are not lawyers
                    and do not provide legal advice. Our FOIA templates and
                    guidance are educational resources only. Always consult with
                    a qualified attorney for specific legal advice regarding
                    your situation.
                  </p>
                </div>

                <div>
                  <h3 className="font-agency text-h5 text-[#343753] mb-4">
                    Limitation of Liability
                  </h3>
                  <p>
                    To the maximum extent permitted by law, the HOLE Foundation
                    shall not be liable for any indirect, incidental, special,
                    consequential, or punitive damages, including loss of
                    profits, data, or use, even if advised of the possibility of
                    such damages.
                  </p>
                </div>

                <div>
                  <h3 className="font-agency text-h5 text-[#343753] mb-4">
                    Indemnification
                  </h3>
                  <p>
                    You agree to indemnify, defend, and hold harmless the HOLE
                    Foundation, its officers, directors, and employees from any
                    claims, damages, or costs (including reasonable attorneys'
                    fees) arising from your use of our platform or violation of
                    these terms.
                  </p>
                </div>

                <div>
                  <h3 className="font-agency text-h5 text-[#343753] mb-4">
                    Governing Law
                  </h3>
                  <p>
                    These terms and conditions are governed by and construed in
                    accordance with the laws of the jurisdiction in which the
                    HOLE Foundation is registered, and you irrevocably submit to
                    the exclusive jurisdiction of the courts in that location.
                  </p>
                </div>

                <div>
                  <h3 className="font-agency text-h5 text-[#343753] mb-4">
                    Severability
                  </h3>
                  <p>
                    If any provision of these terms is found to be invalid or
                    unenforceable, that provision shall be modified to the
                    minimum extent necessary to make it valid, and the remaining
                    provisions shall continue in full force and effect.
                  </p>
                </div>

                <div className="pt-4 border-t border-gray-200">
                  <p className="text-text-sm-custom text-[#343753]/80">
                    <strong>Last Updated:</strong> January 2025
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  );
}
