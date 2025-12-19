import { useNavigate } from "react-router-dom";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

interface UnderConstructionProps {
  pageName?: string;
  expectedLaunch?: string;
}

export default function UnderConstruction({
  pageName = "This Feature",
  expectedLaunch = "Coming Soon"
}: UnderConstructionProps) {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation />

      <div className="flex-1 w-full bg-[#F4F4F2] flex items-center justify-center px-8 py-16">
        <div className="max-w-2xl mx-auto text-center space-y-8">
          {/* Construction Icon */}
          <div className="text-8xl mb-4">
            🚧
          </div>

          {/* Heading */}
          <div className="space-y-4">
            <h1 className="font-agency text-h1 font-bold text-[#343753]">
              {pageName}
            </h1>
            <p className="font-muller text-h4 text-brand-orange">
              Under Construction
            </p>
          </div>

          {/* Message */}
          <div className="bg-white shadow-md border border-gray-100 rounded-lg p-8 space-y-4">
            <p className="font-muller text-text-lg-custom text-[#23263C]">
              We're building something great here. This feature is currently in
              development and will be available soon.
            </p>
            <p className="font-jetbrains text-sm text-brand-orange">
              Expected Launch: {expectedLaunch}
            </p>
          </div>

          {/* What's Available Now */}
          <div className="bg-white shadow-md border border-gray-100 rounded-lg p-6 space-y-4">
            <h3 className="font-muller text-lg font-bold text-[#343753]">
              What's Available Now:
            </h3>
            <ul className="space-y-3 text-left">
              <li className="flex items-start gap-3">
                <span className="text-green-500 text-xl">✓</span>
                <div>
                  <p className="font-muller font-bold text-[#343753]">Transparency Map</p>
                  <p className="font-jetbrains text-xs text-[#23263C]">
                    Interactive map of all 52 jurisdictions with live data
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-green-500 text-xl">✓</span>
                <div>
                  <p className="font-muller font-bold text-[#343753]">Transparency Wiki</p>
                  <p className="font-jetbrains text-xs text-[#23263C]">
                    Complete FOIA laws for all states + federal government
                  </p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-green-500 text-xl">✓</span>
                <div>
                  <p className="font-muller font-bold text-[#343753]">Full Statute Texts</p>
                  <p className="font-jetbrains text-xs text-[#23263C]">
                    View complete, unabridged statute text for any jurisdiction
                  </p>
                </div>
              </li>
            </ul>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <button
              onClick={() => navigate("/transparency-map")}
              className="px-8 py-4 bg-brand-orange text-white font-muller font-bold rounded-lg hover:bg-brand-orange/90 transition-colors"
            >
              Explore Transparency Map
            </button>
            <button
              onClick={() => navigate("/wiki")}
              className="px-8 py-4 bg-brand-azure text-white font-muller font-bold rounded-lg hover:bg-brand-azure/90 transition-colors"
            >
              Browse Wiki
            </button>
            <button
              onClick={() => navigate("/")}
              className="px-8 py-4 bg-transparent border border-gray-300 text-[#343753] font-muller font-medium rounded-lg hover:bg-gray-100 transition-colors"
            >
              Back to Home
            </button>
          </div>

          {/* Contact/Notify */}
          <div className="pt-8 border-t border-gray-200">
            <p className="font-jetbrains text-xs text-[#23263C] mb-3">
              Want to be notified when this launches?
            </p>
            <a
              href="mailto:info@theholefoundation.org?subject=Notify%20me%20about%20new%20features"
              className="inline-flex items-center gap-2 text-brand-orange hover:text-brand-orange/80 font-muller font-medium transition-colors"
            >
              <span>info@theholefoundation.org</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </a>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
