"use client";

import { useState } from "react";
import Navigation from "@/components/Navigation";
import Breadcrumbs from "@/components/Breadcrumbs";
import Footer from "@/components/Footer";
import InteractiveMap from "@/components/figma-map/InteractiveMap";
import { StateModal } from "@/components/figma-map/StateModal";

interface StateData {
  name: string;
  code: string;
  responseTime: string;
  exemptions: number;
  statuteName?: string;
  statuteCitation?: string;
  population?: number;
  capitalCity?: string;
  officialWebsite?: string;
}

// Preview data for the map
const previewStateData: Record<string, StateData> = {
  TX: {
    name: "Texas",
    code: "TX",
    responseTime: "10 business days",
    exemptions: 10,
    statuteName: "Texas Public Information Act",
    statuteCitation: "Tex. Gov't Code § 552.001",
  },
  CA: {
    name: "California",
    code: "CA",
    responseTime: "14 calendar days",
    exemptions: 12,
    statuteName: "California Public Records Act",
    statuteCitation: "Cal. Gov. Code § 7920.000 et seq.",
  },
  NY: {
    name: "New York",
    code: "NY",
    responseTime: "20 business days",
    exemptions: 9,
    statuteName: "Freedom of Information Law",
    statuteCitation: "N.Y. Pub. Off. Law § 84 et seq.",
  },
  FL: {
    name: "Florida",
    code: "FL",
    responseTime: "3 business days",
    exemptions: 6,
    statuteName: "Sunshine Law",
    statuteCitation: "Fla. Stat. § 119.01 et seq.",
  },
  FEDERAL: {
    name: "Federal Government",
    code: "FEDERAL",
    responseTime: "20 business days",
    exemptions: 9,
    statuteName: "Freedom of Information Act",
    statuteCitation: "5 U.S.C. § 552",
    population: 331900000,
    capitalCity: "Washington, D.C.",
    officialWebsite: "https://www.foia.gov",
  },
};

export default function TransparencyMap() {
  const [selectedState, setSelectedState] = useState<StateData | null>(null);

  return (
    <div className="min-h-screen">
      <Navigation />

      <div className="w-full bg-[#F4F4F2]">
        <div className="max-w-[1440px] mx-auto px-8 pt-4">
          <Breadcrumbs items={[{ label: "Transparency Tools Preview" }]} variant="light" />
        </div>

        {/* Hero Section - Compelling Intro */}
        <section className="w-full bg-gradient-to-br from-brand-azure to-brand-martinique py-12 lg:py-20">
          <div className="max-w-[1200px] mx-auto px-8 text-center">
            <h1 className="font-agency text-4xl lg:text-6xl font-bold text-white mb-6">
              World-Class Transparency Tools
            </h1>
            <p className="font-muller text-lg lg:text-xl text-white/90 max-w-3xl mx-auto mb-8 leading-relaxed">
              Click any state below to explore our advanced transparency platform at <span className="font-bold text-brand-orange">TheHoleTruth.org</span>.
              Our tools include an interactive transparency map, comprehensive FOIA wiki for all 50 states, and the most advanced FOIA generator in the world.
            </p>
            <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg p-8 max-w-3xl mx-auto">
              <p className="font-muller text-white/95 text-base lg:text-lg leading-relaxed">
                <span className="font-bold text-brand-orange text-xl">Our generator doesn't just ask for your records</span> — it crafts requests based on your unique <span className="font-bold">rights of access</span> and automatically integrates language to overcome exemptions to disclosure that might normally keep you from getting the records you're after. Built on our world-class transparency database.
              </p>
            </div>
          </div>
        </section>

        {/* Map Section */}
        <section className="w-full bg-[#F4F4F2]">
          <div className="max-w-[1440px] mx-auto px-8 py-12 lg:py-16">
            <div className="mb-8">
              <div className="bg-white border border-gray-200 rounded-lg p-6 lg:p-10 max-w-4xl mx-auto shadow-lg">
                <div className="flex items-center justify-between mb-8">
                  <h2 className="font-agency text-2xl lg:text-3xl font-bold text-[#343753]">
                    Explore by State
                  </h2>
                  <span className="text-sm text-brand-azure font-muller font-medium">
                    Preview Mode
                  </span>
                </div>

                <p className="font-muller text-gray-600 mb-6 text-center">
                  Click any state to see a preview, then visit TheHoleTruth.org to access the full tools
                </p>

                {/* Beautiful Figma map with spring animations */}
                <InteractiveMap
                  onStateClick={(stateCode) => {
                    const state = previewStateData[stateCode] || {
                      name: "State",
                      code: stateCode,
                      responseTime: "3-20 business days",
                      exemptions: 8,
                      statuteName: "Public Records Law",
                      statuteCitation: "View full details at TheHoleTruth.org",
                    };
                    setSelectedState(state);
                  }}
                />
              </div>
            </div>

            {/* Features Grid */}
            <div className="mt-16 grid lg:grid-cols-2 gap-8">
              <div className="bg-white rounded-lg p-8 space-y-6 shadow-lg border border-gray-200">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-brand-azure/10 rounded-lg flex items-center justify-center">
                    <span className="text-brand-azure font-bold text-2xl">🎯</span>
                  </div>
                  <h3 className="font-agency text-2xl font-bold text-[#343753]">
                    Our Transparency Tools
                  </h3>
                </div>
                <ul className="space-y-4 text-sm text-[#23263C] font-muller">
                  <li className="flex gap-4">
                    <span className="text-brand-azure font-bold text-xl flex-shrink-0">🗺️</span>
                    <div>
                      <span className="font-bold block text-base">Interactive Transparency Map</span>
                      <span className="text-gray-600">Explore laws, response times, and exemptions for all 50 states and federal FOIA</span>
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <span className="text-brand-azure font-bold text-xl flex-shrink-0">📚</span>
                    <div>
                      <span className="font-bold block text-base">Comprehensive FOIA Wiki</span>
                      <span className="text-gray-600">State-by-state guides with statute citations, agency contacts, and best practices</span>
                    </div>
                  </li>
                  <li className="flex gap-4">
                    <span className="text-brand-azure font-bold text-xl flex-shrink-0">🤖</span>
                    <div>
                      <span className="font-bold block text-base">AI-Powered FOIA Generator</span>
                      <span className="text-gray-600">Generate optimized requests tailored to your rights of access and jurisdiction</span>
                    </div>
                  </li>
                </ul>
              </div>

              <div className="bg-white rounded-lg p-8 space-y-6 shadow-lg border border-gray-200">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-brand-orange/10 rounded-lg flex items-center justify-center">
                    <span className="text-brand-orange font-bold text-2xl">⚡</span>
                  </div>
                  <h3 className="font-agency text-2xl font-bold text-[#343753]">
                    Why We're Different
                  </h3>
                </div>
                <ul className="space-y-4 text-sm text-[#23263C] font-muller">
                  <li className="flex gap-3">
                    <span className="text-brand-orange font-bold flex-shrink-0">✓</span>
                    <span><span className="font-bold">Rights-Based Requests:</span> Crafts arguments based on your specific rights of access (journalist, resident, researcher, etc.)</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-brand-orange font-bold flex-shrink-0">✓</span>
                    <span><span className="font-bold">Exemption Defense:</span> Automatically integrates language to overcome common exemptions before agencies can claim them</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-brand-orange font-bold flex-shrink-0">✓</span>
                    <span><span className="font-bold">World-Class Database:</span> Powered by our comprehensive transparency database with all 50 state laws</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-brand-orange font-bold flex-shrink-0">✓</span>
                    <span><span className="font-bold">Legally Sound:</span> Creates professional Word documents ready to submit with statutory citations</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Call-to-Action: Visit TheHoleTruth.org */}
        <section className="w-full bg-brand-orange py-16 lg:py-24">
          <div className="max-w-[1200px] mx-auto px-8">
            <div className="text-center space-y-8">
              <h2 className="font-agency text-4xl lg:text-5xl font-bold text-white">
                Ready to Exercise Your Right to Know?
              </h2>
              <p className="font-muller text-xl text-white/95 max-w-3xl mx-auto leading-relaxed">
                Visit <span className="font-bold">TheHoleTruth.org</span> to access our full suite of transparency tools — from our interactive map and comprehensive wiki to the most advanced FOIA generator in the world. Built by transparency experts, powered by AI, designed for citizens.
              </p>
              <a
                href="https://theholetruth.org"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-10 py-5 bg-white text-brand-orange font-bold rounded-lg hover:bg-gray-100 transition-all hover:scale-105 font-agency text-xl group shadow-xl"
              >
                <span>Launch TheHoleTruth.org</span>
                <svg
                  className="w-6 h-6 group-hover:translate-x-2 transition-transform"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 7l5 5m0 0l-5 5m5-5H6"
                  />
                </svg>
              </a>
              <p className="font-muller text-sm text-white/80 mt-6">
                Free to use • No account required • Built for everyone
              </p>
            </div>
          </div>
        </section>

        <Footer />
      </div>

      {/* State Details Modal - Links to TheHoleTruth.org */}
      <StateModal
        state={selectedState}
        onClose={() => setSelectedState(null)}
      />
    </div>
  );
}
