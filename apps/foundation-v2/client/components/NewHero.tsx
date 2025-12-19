import astronautImage from "@/assets/images/astronaut-hero.png";
import dottedShape from "@/assets/images/dotted-shape.png";
import downloadIcon from "@/assets/images/download-icon.png";

export default function NewHero() {

  return (
    <section
      className="w-full relative overflow-hidden h-[697px]"
      style={{
        background: "linear-gradient(180deg, #6C77BB 89.706%, #313655 29.575%)",
      }}
    >
      <div className="max-w-[1440px] mx-auto px-8 lg:px-[89px] h-full relative">
        {/* Dotted Decorative Shape */}
        <div
          className="absolute hidden lg:block"
          style={{
            top: "555.63px",
            left: "809px",
            width: "93px",
            height: "93px",
          }}
        >
          <img
            src={dottedShape}
            alt=""
            className="w-full h-full object-contain"
          />
        </div>

        {/* Hero Content - Left Side */}
        <div
          className="absolute flex flex-col items-start gap-[30px] max-w-[720px]"
          style={{
            top: "55.63px",
            left: "89px",
          }}
        >
          <div className="flex flex-col gap-[72px] items-start">
            {/* Main Headline */}
            <h1
              className="font-['AgencyFB',sans-serif] font-bold uppercase text-[#CBDBFF]"
              style={{
                fontSize: "64px",
                lineHeight: "128px",
                letterSpacing: "0",
                maxWidth: "726.897px",
              }}
            >
              May the truth be with you
            </h1>

            {/* Subtitle */}
            <p
              className="font-inter text-white"
              style={{
                fontSize: "24px",
                lineHeight: "32px",
                maxWidth: "470px",
              }}
            >
              Welcome to the HOLE Foundation - Home of the HOLE Truth Project -
              Where we advocate to make public records truly public through the
              use of artificial intelligence
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex gap-[20px] items-center flex-wrap">
            {/* Get Started Button */}
            <a
              href="https://theholetruth.org"
              className="flex items-center justify-center px-[28px] py-[13px] border border-[rgba(239,241,255,0.4)] rounded-md hover:bg-white/10 transition-colors cursor-pointer"
            >
              <span className="font-['AgencyFB',sans-serif] font-bold text-[19px] text-[rgba(239,241,255,0.7)]">
                Get Started
              </span>
            </a>

            {/* Download App */}
            <div className="flex gap-[10px] items-center">
              <div className="w-[24px] h-[24px]">
                <img
                  src={downloadIcon}
                  alt="Download"
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="font-['JetBrains_Mono',sans-serif] text-[16px] text-[#8EA0D1]">
                Download App (Coming Soon)
              </span>
            </div>
          </div>
        </div>

        {/* Hero Image - Right Side (Astronaut) */}
        <div
          className="absolute hidden lg:block"
          style={{
            top: "76.63px",
            left: "853px",
            width: "499px",
            height: "523px",
          }}
        >
          <img
            src={astronautImage}
            alt="HOLE Foundation Astronaut"
            className="w-full h-full object-cover shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)]"
          />
        </div>

        {/* Mobile Version - Stack Vertically */}
        <div className="lg:hidden flex flex-col items-start gap-8 pt-12 pb-8">
          {/* Main Headline (Mobile) */}
          <h1
            className="font-['AgencyFB',sans-serif] font-bold uppercase text-[#CBDBFF]"
            style={{
              fontSize: "48px",
              lineHeight: "56px",
            }}
          >
            May the truth be with you
          </h1>

          {/* Astronaut Image (Mobile) */}
          <div className="w-full max-w-[400px] mx-auto">
            <img
              src={astronautImage}
              alt="HOLE Foundation Astronaut"
              className="w-full h-auto object-contain rounded-lg shadow-lg"
            />
          </div>

          {/* Subtitle (Mobile) */}
          <p
            className="font-inter text-white"
            style={{
              fontSize: "18px",
              lineHeight: "28px",
            }}
          >
            Welcome to the HOLE Foundation - Home of the HOLE Truth Project -
            Where we advocate to make public records truly public through the
            use of artificial intelligence
          </p>

          {/* CTA Buttons (Mobile) */}
          <div className="flex flex-col gap-4 w-full max-w-[400px]">
            {/* Get Started Button */}
            <a
              href="https://theholetruth.org"
              className="flex items-center justify-center px-[28px] py-[13px] border border-[rgba(239,241,255,0.4)] rounded-md hover:bg-white/10 transition-colors cursor-pointer"
            >
              <span className="font-['AgencyFB',sans-serif] font-bold text-[19px] text-[rgba(239,241,255,0.7)]">
                Get Started
              </span>
            </a>

            {/* Download App */}
            <div className="flex gap-[10px] items-center justify-center">
              <div className="w-[24px] h-[24px]">
                <img
                  src={downloadIcon}
                  alt="Download"
                  className="w-full h-full object-contain"
                />
              </div>
              <span className="font-['JetBrains_Mono',sans-serif] text-[16px] text-[#8EA0D1]">
                Download App (Coming Soon)
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
