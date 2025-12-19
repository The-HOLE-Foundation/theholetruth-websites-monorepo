export default function DonationWidget() {

  return (
    <section className="w-full bg-brand-dark py-12 lg:py-16">
      <div className="max-w-[1440px] mx-auto px-8">
        <div className="text-center mb-8">
          <h2 className="font-agency text-h2 font-bold text-white mb-4">
            Support Our Mission
          </h2>
          <p className="font-muller text-text-lg-custom text-brand-gray max-w-2xl mx-auto">
            Help us democratize government transparency. Your donation directly funds AI tools
            that empower citizens to hold government accountable.
          </p>
        </div>

        {/* PayBetter Pro Donation Widget */}
        <div className="max-w-2xl mx-auto bg-white rounded-lg p-8">
          <div
            id="pbp-donation-widget"
            data-link-id="dl_cee39710-6706-41c1-8050-f61ddc0431b7"
            data-organisation-id="organisation_000000D9hDeF0Xn2BScEfBv9CnmpE"
          />
        </div>

        {/* Trust Indicators */}
        <div className="mt-8 text-center">
          <p className="font-jetbrains text-xs text-brand-gray">
            🔒 Secure donation processing via PayBetter Pro
            <br />
            The HOLE Foundation is a 501(c)(3) nonprofit. Tax ID: [TBD]
            <br />
            All donations are tax-deductible to the extent allowed by law.
          </p>
        </div>

        {/* Alternative: Link to donate.theholetruth.org */}
        <div className="mt-6 text-center">
          <a
            href="https://donate.theholetruth.org"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-brand-orange hover:text-brand-orange/80 font-muller font-medium transition-colors"
          >
            <span>Or visit our dedicated donation portal</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
