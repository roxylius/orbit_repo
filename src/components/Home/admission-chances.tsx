"use client";

import React from "react";
import Image from "next/image";
import { ChevronDown } from "lucide-react";

export default function AdmissionChances() {
  return (
    <section className="w-full py-8">
      <div className="max-w-6xl mx-auto px-4">
        <div className="bg-white rounded-[36px] p-8 shadow-sm flex flex-col gap-6">
          {/* Heading */}
          <h2 className="text-[32px] sm:text-[40px] lg:text-[48px] leading-[120%] tracking-[-0.96px]">
            <span className="font-instrument-sans font-medium text-[#0D0D0D]">
              Will You Get this{" "}
            </span>
            <span className="font-playfair italic font-normal bg-gradient-to-r from-[#6459E7] via-[#F44DE1] to-[#F16D6F] bg-clip-text text-transparent">
              Scholarship?
            </span>
          </h2>

          {/* Content Grid */}
          <div className="flex flex-col lg:flex-row justify-between items-start gap-6">
            {/* Left Side - Legend & Dropdown */}
            <div className="flex flex-col gap-6 w-full lg:w-[232px]">
              {/* Legend */}
              <div className="flex flex-col gap-6">
                <div className="flex items-center gap-[7px]">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <circle
                      cx="10"
                      cy="10"
                      r="9"
                      fill="#632EE5"
                      fillOpacity="0.6"
                      stroke="#632EE5"
                      strokeWidth="2"
                    />
                  </svg>
                  <span className="text-[#404040] font-space-grotesk text-xs font-medium">
                    Accepted
                  </span>
                </div>

                <div className="flex items-center gap-[7px]">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <circle
                      cx="10"
                      cy="10"
                      r="9"
                      fill="#FE395C"
                      fillOpacity="0.6"
                      stroke="#FE395C"
                      strokeWidth="2"
                    />
                  </svg>
                  <span className="text-[#404040] font-space-grotesk text-xs font-medium">
                    Rejected
                  </span>
                </div>

                <div className="flex items-center gap-[7px]">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <circle
                      cx="10"
                      cy="10"
                      r="9"
                      fill="#F49C46"
                      fillOpacity="0.6"
                      stroke="#F49C46"
                      strokeWidth="2"
                    />
                  </svg>
                  <span className="text-[#404040] font-space-grotesk text-xs font-medium">
                    Considering
                  </span>
                </div>
              </div>

              {/* Dropdown */}
              <div className="flex items-center justify-between h-[51px] px-4 py-3 border border-[#E0E0E0] cursor-pointer hover:bg-gray-50 transition-colors">
                <span className="flex-1 text-[#404040] font-space-grotesk text-lg leading-[150%]">
                  All Majors
                </span>
                <ChevronDown className="w-6 h-6 text-black" />
              </div>
            </div>

            {/* Right Side - Chart */}
            <div className="flex flex-col gap-4 w-full lg:w-[571px] relative">
              <h3 className="text-[#0D0D0D] font-space-grotesk text-xl font-medium leading-7">
                High School GPA
              </h3>

              {/* Chart Container */}
              <div className="flex items-start gap-2">
                {/* Y-axis Labels */}
                <div className="flex flex-col justify-between gap-[54px] pb-7 w-[47px]">
                  <span className="text-[#404040] font-space-grotesk text-xs font-medium">
                    GPA 4
                  </span>
                  <span className="text-[#404040] font-space-grotesk text-xs font-medium">
                    GPA 3.5
                  </span>
                  <span className="text-[#404040] font-space-grotesk text-xs font-medium">
                    GPA 3
                  </span>
                  <span className="text-[#404040] font-space-grotesk text-xs font-medium">
                    GPA 2.5
                  </span>
                  <span className="text-[#404040] font-space-grotesk text-xs font-medium">
                    GPA 2
                  </span>
                </div>

                {/* Chart & X-axis */}
                <div className="flex flex-col gap-2 flex-1">
                  {/* Chart Placeholder */}
                  <div className="relative h-[296px] bg-gray-100 rounded-lg flex items-center justify-center">
                    <span className="text-gray-400 font-space-grotesk text-sm">
                      Chart Visualization
                    </span>
                  </div>

                  {/* X-axis Labels */}
                  <div className="flex justify-between items-center">
                    <span className="text-[#404040] font-space-grotesk text-xs font-medium">
                      GMAT 500
                    </span>
                    <span className="text-[#404040] font-space-grotesk text-xs font-medium">
                      GMAT 600
                    </span>
                    <span className="text-[#404040] font-space-grotesk text-xs font-medium">
                      GMAT 700
                    </span>
                    <span className="text-[#404040] font-space-grotesk text-xs font-medium">
                      GMAT 800
                    </span>
                  </div>
                </div>
              </div>

              {/* Overlay Card */}
              {/* <div className="absolute bottom-0 left-0 lg:left-[14px] w-full lg:w-[542px] max-w-[542px] bg-white shadow-[0_0_17.4px_0_rgba(0,0,0,0.17)] flex flex-col sm:flex-row items-center gap-[22px] p-4">
                <div className="relative w-[130px] h-[92px] flex-shrink-0">
                  <svg
                    width="130"
                    height="92"
                    viewBox="0 0 130 92"
                    fill="none"
                    className="w-full h-full"
                  >
                    <rect x="40" y="20" width="50" height="60" fill="#E5E7EB" rx="2" />
                    <rect x="45" y="25" width="10" height="10" fill="#9CA3AF" />
                    <rect x="60" y="25" width="10" height="10" fill="#9CA3AF" />
                    <rect x="75" y="25" width="10" height="10" fill="#9CA3AF" />
                    <rect x="45" y="40" width="10" height="10" fill="#9CA3AF" />
                    <rect x="60" y="40" width="10" height="10" fill="#9CA3AF" />
                    <rect x="75" y="40" width="10" height="10" fill="#9CA3AF" />
                    <rect x="45" y="55" width="10" height="10" fill="#9CA3AF" />
                    <rect x="60" y="55" width="10" height="10" fill="#9CA3AF" />
                    <rect x="75" y="55" width="10" height="10" fill="#9CA3AF" />
                    <path d="M40 20 L65 5 L90 20" fill="#D1D5DB" />
                  </svg>
                </div>

                <div className="flex flex-col gap-4 flex-1">
                  <div className="text-[#404040] leading-[150%]">
                    <span className="font-space-grotesk font-medium text-xl">
                      What Are Your Chances?{" "}
                    </span>
                    <span className="font-space-grotesk font-normal text-base">
                      See how you compare to current students and your competition.
                    </span>
                  </div>

                  <button className="h-[52px] px-6 py-[13px] rounded-2xl border border-white/12 bg-[#632EE5] shadow-[0_9px_12px_0_rgba(14,18,27,0.02)] flex items-center justify-center gap-2 hover:bg-[#5527CC] transition-all">
                    <span className="text-white font-instrument-sans text-lg font-medium leading-[100%] tracking-[-0.36px]">
                      See Your Chances
                    </span>
                  </button>
                </div>
              </div> */}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
