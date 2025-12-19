import { Download } from "lucide-react";

export default function Hero() {

  return (
    <section className="w-full bg-[#F4F4F2] relative overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-8 lg:px-[135px] py-20 lg:py-0 lg:min-h-[800px] relative">
        <div className="lg:absolute lg:inset-0 flex items-center">
          <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-0 items-center">
            {/* Left Content */}
            <div className="space-y-8 lg:space-y-[80px] lg:pt-[157px] pl-2.5">
              <div className="space-y-7">
                <h1 className="font-agency text-[60px] lg:text-[96px] leading-[60px] lg:leading-[96px] font-bold text-[#343753] uppercase max-w-[727px]">
                  Shining light in the<br />HOLES where democracy<br />goes dark
                </h1>
                <p className="font-martianmono text-base leading-6 text-[#23263C] max-w-[727px]">
                  Welcome to the HOLE Foundation (Honest Oversight & Legal Ethics) Where we're harnessing the power of AI to make accessing public records easy and simple.
                </p>
                <p className="font-martianmono text-base leading-6 text-[#23263C] max-w-[727px]">
                  read more about us below or click get started to head over to theholetruth.org and start requesting records.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-5">
                <a
                  href="https://theholetruth.org"
                  className="flex items-center gap-2.5 px-7 py-[13px] bg-[#F97316] text-white font-inter text-base font-medium rounded-md hover:bg-[#E55A00] transition-colors cursor-pointer"
                >
                  Get Started
                </a>
                
                <div className="flex items-center gap-2.5">
                  <div className="w-6 h-6 rounded-full bg-[#F97316] flex items-center justify-center flex-shrink-0">
                    <Download size={12} className="text-white" strokeWidth={2.5} />
                  </div>
                  <span className="text-[#464646] font-inter text-base font-medium">
                    Download App (coming soon)
                  </span>
                </div>
              </div>
            </div>

            {/* Right Content - Image */}
            <div className="relative flex items-center justify-center lg:justify-start lg:pl-[102px] lg:pt-[147px]">
              <div className="w-full max-w-[542px] relative">
                {/* Decorative Dotted Pattern - behind the image */}
                <div className="absolute bottom-0 left-0 w-[93px] h-[93px] hidden lg:grid grid-cols-5 gap-[17px] pointer-events-none -z-10">
                  {Array.from({ length: 25 }).map((_, i) => (
                    <div key={i} className="w-[5px] h-[5px] rounded-full bg-[#3758F9]" />
                  ))}
                </div>
                
                <img
                  src="https://api.builder.io/api/v1/image/assets/TEMP/008c07984476cabfb6c87003c433c95a034469b8?width=1083"
                  alt="HOLE Foundation - Your Right to Know, Our AI to Show"
                  className="w-full h-auto object-contain relative z-0"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
