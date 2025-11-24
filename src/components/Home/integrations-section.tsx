"use client";

import React from "react";
import Lottie from "lottie-react";
import lottieIcon from "../../../public/animations/lottieIcon.json";

const integrationBadges = [
  {
    top: "top-0",
    left: "left-[83px]",
    icon: "/images/image-17.png",
    text: "AI Essay Editor",
  },
  {
    top: "top-[84px]",
    left: "left-[194px]",
    icon: "/images/image-16.png",
    text: "Right Fit Matcher",
  },
  {
    top: "top-[166px]",
    left: "left-[119px]",
    icon: "/images/image-21.png",
    text: "Application Planner",
  },
  {
    top: "top-[84px]",
    left: "left-0",
    icon: "/images/image-19.png",
    text: "AI Essay Editor",
  },
];

const rightIntegrationBadges = [
  {
    top: "top-0",
    left: "left-[120px]",
    icon: "/images/image-24.png",
    text: "Mentor Marketplace",
  },
  {
    top: "top-[166px]",
    left: "left-[156px]",
    icon: "/images/image-20.png",
    text: "AI Essay Editor",
  },
  {
    top: "top-[84px]",
    left: "left-0",
    icon: "/images/image-22.png",
    text: "AI Counselor: Solvi",
  },
  {
    top: "top-[84px]",
    left: "left-[249px]",
    icon: "/images/image-23.png",
    text: "LOR Writer",
  },
];

const IntegrationsSection: React.FC = () => {
  return (
    <section className="w-full py-20 px-4 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto pb-10">
        <div className="flex flex-col items-center gap-16 relative">
          {/* Header Content */}
          <div className="flex flex-col items-center gap-4 max-w-[829px] w-full z-10">
            {/* Badge */}
            <div className="flex h-9 px-4 py-1 items-center gap-1.5 rounded-[32px] border border-[#E3EAF1] bg-white">
              <svg
                width="18"
                height="18"
                viewBox="0 0 18 18"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-[1.125rem] h-[1.125rem]"
              >
                <path
                  d="M2.56082 11.5493C1.60191 11.1013 0.9375 10.1286 0.9375 9C0.9375 7.87137 1.60191 6.89875 2.56082 6.45071C2.48063 6.18934 2.4375 5.91196 2.4375 5.625C2.4375 4.24501 3.43139 3.09715 4.7424 2.85819C4.97943 1.76023 5.95614 0.9375 7.125 0.9375C8.47119 0.9375 9.5625 2.02881 9.5625 3.375V14.625C9.5625 15.9712 8.47119 17.0625 7.125 17.0625C5.95614 17.0625 4.97944 16.2398 4.7424 15.1418C3.43139 14.9029 2.4375 13.755 2.4375 12.375C2.4375 12.088 2.48063 11.8107 2.56082 11.5493Z"
                  fill="#EB6DF7"
                />
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M13.3125 3.5625C13.3125 2.94118 13.8162 2.4375 14.4375 2.4375C15.0588 2.4375 15.5625 2.94118 15.5625 3.5625C15.5625 4.18382 15.0588 4.6875 14.4375 4.6875C14.3367 4.6875 14.239 4.67425 14.1461 4.64939L13.1477 5.64775C13.0423 5.75324 12.8992 5.8125 12.75 5.8125H11.25C10.9393 5.8125 10.6875 5.56066 10.6875 5.25C10.6875 4.93934 10.9393 4.6875 11.25 4.6875H12.517L13.3506 3.8539C13.3258 3.76096 13.3125 3.66328 13.3125 3.5625Z"
                  fill="#EB6DF7"
                />
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M10.6875 12.75C10.6875 12.4393 10.9393 12.1875 11.25 12.1875H12.75C12.8992 12.1875 13.0423 12.2468 13.1477 12.3523L14.1461 13.3506C14.239 13.3258 14.3367 13.3125 14.4375 13.3125C15.0588 13.3125 15.5625 13.8162 15.5625 14.4375C15.5625 15.0588 15.0588 15.5625 14.4375 15.5625C13.8162 15.5625 13.3125 15.0588 13.3125 14.4375C13.3125 14.3367 13.3258 14.239 13.3506 14.1461L12.517 13.3125H11.25C10.9393 13.3125 10.6875 13.0607 10.6875 12.75Z"
                  fill="#EB6DF7"
                />
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M13.463 8.4375C13.6575 8.10124 14.0211 7.875 14.4375 7.875C15.0588 7.875 15.5625 8.37868 15.5625 9C15.5625 9.62132 15.0588 10.125 14.4375 10.125C14.0211 10.125 13.6575 9.89876 13.463 9.5625H11.25C10.9393 9.5625 10.6875 9.31066 10.6875 9C10.6875 8.68934 10.9393 8.4375 11.25 8.4375H13.463Z"
                  fill="#EB6DF7"
                />
              </svg>
              <div className="text-[#636977] font-space-grotesk text-sm font-medium leading-[120%] tracking-[0.14px] uppercase">
                INTEGRATIONS
              </div>
            </div>

            {/* Heading */}
            <div className="w-full">
              <h2 className="text-[#05011C] text-center font-instrument-sans text-[40px] sm:text-[48px] font-medium leading-[120%] tracking-[-0.96px]">
                Seamless Integrations That{" "}
                <span className="italic font-playfair text-transparent bg-gradient-to-r from-[#6459E7] via-[#F44DE1] to-[#F16D6F] bg-clip-text">
                  Power Your AI Agent
                </span>
              </h2>
            </div>

            {/* Description */}
            <p className="text-[#636977] text-center font-instrument-sans text-lg font-normal leading-[160%] max-w-[805px]">
              Orbit AI connects with the tools students, parents, and counselors already use—making applications, scheduling, and communication simpler, faster, and more connected.
            </p>

            {/* CTA Button */}
            <button className="flex h-[52px] px-6 py-3 justify-center items-center gap-2 rounded-2xl border-[1.5px] border-white/12 bg-gradient-to-b from-white/16 to-white/0 bg-[#632EE5] shadow-[0_9px_12px_0_rgba(14,18,27,0.02)] hover:shadow-lg transition-all relative overflow-hidden group">
              <div className="absolute inset-x-0 -bottom-4 h-12 bg-white/80 rounded-full blur-[36px] opacity-0 group-hover:opacity-100 transition-opacity" />
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="w-[1.25rem] h-[1.25rem] relative z-10"
              >
                <path
                  d="M10.8333 1.6665L3.41121 10.573C3.12054 10.9219 2.9752 11.0963 2.97298 11.2436C2.97105 11.3716 3.02811 11.4934 3.12771 11.5739C3.24229 11.6665 3.46931 11.6665 3.92336 11.6665H10L9.16666 18.3332L16.5888 9.42663C16.8795 9.07782 17.0248 8.90341 17.027 8.75612C17.0289 8.62807 16.9719 8.50625 16.8723 8.42576C16.7577 8.33317 16.5307 8.33317 16.0766 8.33317H10L10.8333 1.6665Z"
                  fill="white"
                  stroke="white"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span className="text-white text-center font-instrument-sans text-lg font-medium leading-[100%] tracking-[-0.36px] capitalize relative z-10">
                Access your dashboard
              </span>
            </button>
          </div>

          {/* Integration Visualization */}
          <div className="relative w-full max-w-[1152px] h-[250px] mx-auto hidden lg:block">
            <div className="relative w-[1152px] h-[250px]">
              {/* Mask group centered on Solvi AI circle */}
              <img
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1212px] h-[709px]"
                alt="Mask group"
                src="/images/mask-group.png"
              />

              <img
                className="absolute top-[38px] left-[120px] w-[884px] h-[174px]"
                alt="Lines"
                src="/images/lines.png"
              />

              <div className="absolute top-[18px] left-0 w-96 h-[214px]">
                {integrationBadges.map((badge, index) => (
                  <button
                    key={`left-badge-${index}`}
                    className={`inline-flex h-12 items-center justify-center gap-2 pl-3 pr-[18px] py-2.5 absolute ${badge.top} ${badge.left} bg-white rounded-[52px] border border-solid border-[#e1e4ea] hover:bg-white`}
                  >
                    <img
                      className="relative w-7 h-7 object-cover"
                      alt="Image"
                      src={badge.icon}
                    />

                    <div className="relative w-fit [font-family:'Instrument_Sans',Helvetica] font-normal text-black text-base text-center tracking-[0] leading-4 whitespace-nowrap">
                      {badge.text}
                    </div>
                  </button>
                ))}
              </div>

              <div className="absolute top-[18px] left-[754px] w-[398px] h-[214px]">
                {rightIntegrationBadges.map((badge, index) => (
                  <button
                    key={`right-badge-${index}`}
                    className={`inline-flex h-12 items-center justify-center gap-2 pl-3 pr-[18px] py-2.5 absolute ${badge.top} ${badge.left} bg-white rounded-[52px] border border-solid border-[#e1e4ea] hover:bg-white`}
                  >
                    <img
                      className="relative w-7 h-7 object-cover"
                      alt="Image"
                      src={badge.icon}
                    />

                    <div className="relative w-fit [font-family:'Instrument_Sans',Helvetica] font-normal text-black text-base text-center tracking-[0] leading-4 whitespace-nowrap">
                      {badge.text}
                    </div>
                  </button>
                ))}
              </div>

              <div className="absolute top-0 left-[444px] w-[15.625rem] h-[15.625rem] rounded-[7.8125rem] bg-[linear-gradient(180deg,rgba(242,251,255,1)_0%,rgba(254,247,241,1)_100%)]">
                <div className="absolute top-[2.1875rem] left-[2.1875rem] w-[11.25rem] h-[11.25rem] rounded-[5.625rem] bg-[linear-gradient(180deg,rgba(229,242,255,1)_0%,rgba(255,229,237,1)_100%),linear-gradient(180deg,rgba(229,247,255,1)_0%,rgba(254,239,229,1)_100%)]" />

                <div className="absolute top-[4.6875rem] left-[4.6875rem] w-[6.25rem] h-[6.25rem] bg-background-colorwhite rounded-[3.125rem]" />

                <button className="flex w-[4.25rem] h-[4.25rem] items-center justify-center gap-1.5 p-2 absolute top-[5.6875rem] left-[5.6875rem] rounded-[3rem] border-[none] bg-[linear-gradient(180deg,rgba(255,255,255,0.16)_0%,rgba(255,255,255,0)_100%),linear-gradient(0deg,rgba(235,109,247,1)_0%,rgba(235,109,247,1)_100%)] before:content-[''] before:absolute before:inset-0 before:p-px before:rounded-[3rem] before:[background:linear-gradient(180deg,rgba(255,255,255,0.12)_0%,rgba(255,255,255,0)_100%)] before:[-webkit-mask:linear-gradient(#fff_0_0)_content-box,linear-gradient(#fff_0_0)] before:[-webkit-mask-composite:xor] before:[mask-composite:exclude] before:z-[1] before:pointer-events-none">
                  <div className="flex flex-col w-[1.55625rem] items-center justify-center relative">
                    <Lottie
                      className="relative self-stretch w-full h-[1.305625rem]"
                      animationData={lottieIcon}
                      loop={true}
                    />

                    <div className="w-fit ml-[-7.05px] mr-[-7.05px] [font-family:'Playfair_Display',Helvetica] italic text-text-colorwhite text-xs tracking-[-0.24px] leading-[14.4px] whitespace-nowrap relative font-normal">
                      Solvi AI
                    </div>
                  </div>
                </button>
              </div>
            </div>
          </div>

          {/* Mobile View - Simple Grid */}
          <div className="lg:hidden grid grid-cols-2 gap-4 w-full max-w-[500px] mx-auto">
            <div className="flex h-12 px-4 py-2.5 items-center gap-2 rounded-[52px] border border-[#E1E4EA] bg-white shadow-sm">
              <div className="w-[1.75rem] h-[1.75rem] rounded-full bg-gray-100 flex items-center justify-center text-sm">
                📝
              </div>
              <span className="text-[#100E0E] font-instrument-sans text-sm font-normal leading-[100%]">
                AI Essay Editor
              </span>
            </div>
            <div className="flex h-12 px-4 py-2.5 items-center gap-2 rounded-[52px] border border-[#E1E4EA] bg-white shadow-sm">
              <div className="w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center text-sm">
                🎯
              </div>
              <span className="text-[#100E0E] font-instrument-sans text-sm font-normal leading-[100%]">
                Right Fit Matcher
              </span>
            </div>
            <div className="flex h-12 px-4 py-2.5 items-center gap-2 rounded-[52px] border border-[#E1E4EA] bg-white shadow-sm">
              <div className="w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center text-sm">
                📋
              </div>
              <span className="text-[#100E0E] font-instrument-sans text-sm font-normal leading-[100%]">
                Application Planner
              </span>
            </div>
            <div className="flex h-12 px-4 py-2.5 items-center gap-2 rounded-[52px] border border-[#E1E4EA] bg-white shadow-sm">
              <div className="w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center text-sm">
                👨‍🏫
              </div>
              <span className="text-[#100E0E] font-instrument-sans text-sm font-normal leading-[100%]">
                Mentor Marketplace
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default IntegrationsSection;
