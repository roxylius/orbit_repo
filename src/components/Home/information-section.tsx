import { Database } from "lucide-react";

const InformationSection = () => {
  return (
    <section className="w-full bg-white py-20 px-4 lg:px-20">
      <div className="max-w-[1280px] mx-auto flex flex-col items-start gap-14">
        {/* Header Section */}
        <div className="w-full flex flex-col lg:flex-row lg:justify-between lg:items-end gap-8">
          {/* Left: Badge and Heading */}
          <div className="flex flex-col items-start gap-3 lg:max-w-[672px]">
            {/* DATA Badge */}
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-full border border-[#E3EAF1] bg-white h-9">
              <Database className="w-[18px] h-[18px] text-[#ED78F8]" />
              <span className="text-sm font-medium text-[#636977] tracking-[0.01em] uppercase font-space-grotesk">
                DATA
              </span>
            </div>

            {/* Heading */}
            <h2 className="w-full text-[48px] leading-[120%] tracking-[-0.02em] font-medium font-instrument-sans text-[#05011C]">
              The Secret Behind Our{" "}
              <span className="italic font-playfair text-transparent bg-gradient-to-r from-[#6459E7] via-[#F44DE1] to-[#F16D6F] bg-clip-text">
                Perfect Match
              </span>
            </h2>
          </div>

          {/* Right: Description */}
          <div className="lg:w-[413px]">
            <p className="text-lg leading-[160%] font-instrument-sans text-[#636977]">
              Powered by Peterson&apos;s, the gold standard in education data.
              Updated 4 times annually for the most accurate school matches.
            </p>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="w-full flex flex-col gap-4">
          <div className="w-full flex flex-col lg:flex-row items-stretch gap-6">
            {/* Left Column - Peterson's Card */}
            <div className="flex-1 rounded-[32px] bg-gradient-to-b from-[#F2FBFF] to-[#FEF7F1] p-8 flex flex-col justify-between">
              <div className="flex flex-col items-start gap-3 lg:w-[469px]">
                {/* Peterson's Logo */}
                <div className="relative w-[187px] h-9">
                  <svg
                    width="187"
                    height="36"
                    viewBox="0 0 187 36"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <circle cx="18" cy="18" r="16" fill="#E84C3D" />
                    <path
                      d="M11 18C11 14.134 14.134 11 18 11C21.866 11 25 14.134 25 18"
                      stroke="white"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                    <text
                      x="40"
                      y="24"
                      fill="#1F2937"
                      fontSize="16"
                      fontWeight="700"
                      fontFamily="system-ui, -apple-system, sans-serif"
                    >
                      PETERSON&apos;S
                    </text>
                  </svg>
                </div>

                {/* Description */}
                <p className="text-lg leading-[160%] font-instrument-sans text-[#636977]">
                  Peterson&apos;s is a long-established and highly respected
                  provider of educational data, recognized as a gold standard in
                  the higher education community. They publish one of the most
                  comprehensive databases of institutional information, notably
                  the Annual Survey of Undergraduate Institutions. This data is
                  widely used by college publishers, institutions, and services
                  (like ours) to ensure accuracy and provide detailed, reliable
                  information for students and families.
                </p>
              </div>
            </div>

            {/* Right Column - Info Cards */}
            <div className="flex-1 flex flex-col items-start gap-6">
              {/* The Gold Standard Card */}
              <div className="w-full rounded-[24px] border border-[#E3EAF1] bg-white p-6 flex flex-col items-start gap-2">
                <h3 className="w-full text-2xl leading-[130%] tracking-[-0.01em] font-medium font-instrument-sans text-[#05011C]">
                  The Gold Standard
                </h3>
                <p className="w-full text-base leading-[160%] font-instrument-sans text-[#636977]">
                  We use the most comprehensive and trusted data from
                  Peterson&apos;s, the recognized leader in educational
                  information.
                </p>
              </div>

              {/* Always Relevant Card */}
              <div className="w-full rounded-[24px] border border-[#E3EAF1] bg-white p-6 flex flex-col items-start gap-2">
                <h3 className="w-full text-2xl leading-[130%] tracking-[-0.01em] font-medium font-instrument-sans text-[#05011C]">
                  Always Relevant
                </h3>
                <p className="w-full text-base leading-[160%] font-instrument-sans text-[#636977]">
                  Our data is updated as frequently as 4 times a year to ensure
                  that every detail—from admissions statistics to program
                  offerings—is current and our matching algorithm remains
                  perfectly on point.
                </p>
              </div>

              {/* Match With Confidence Card */}
              <div className="w-full rounded-[24px] border border-[#E3EAF1] bg-white p-6 flex flex-col items-start gap-2">
                <h3 className="w-full text-2xl leading-[130%] tracking-[-0.01em] font-medium font-instrument-sans text-[#05011C]">
                  Match With Confidence
                </h3>
                <p className="w-full text-base leading-[160%] font-instrument-sans text-[#636977]">
                  Get reliable matches knowing your results are based on the
                  freshest, most complete information available.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InformationSection;
