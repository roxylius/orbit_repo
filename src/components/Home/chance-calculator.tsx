"use client";

import React, { useState } from "react";
import { Search } from "lucide-react";

const ChanceCalculator = () => {
  const [selectedCourse, setSelectedCourse] = useState<"MBA" | "Undergrad">("MBA");

  return (
    <section className="w-full bg-white py-20 px-4">
      <div className="max-w-[1280px] mx-auto">
        {/* Header Section */}
        <div className="flex flex-col items-center gap-4 mb-[60px]">
          {/* Badge */}
          <div className="flex items-center gap-[6px] px-4 py-1 rounded-full border border-[#E3EAF1] bg-white/30">
            <div className="w-[18px] h-[18px] flex items-center justify-center">
              <svg width="16" height="12" viewBox="0 0 17 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M8.0625 0C10.7145 3.37337e-05 12.7266 1.4287 14.0459 2.79688C14.7088 3.48436 15.2106 4.17003 15.5469 4.68359C15.7153 4.94089 15.8431 5.15675 15.9297 5.30957C15.9713 5.38305 16.0373 5.50815 16.0625 5.55566L16.0654 5.56055C16.1394 5.70845 16.1441 5.88217 16.0791 6.03418L16.0762 6.04004C16.0538 6.08852 15.996 6.21591 15.959 6.29004C15.8818 6.44443 15.7665 6.66178 15.6123 6.9209C15.3044 7.43822 14.8359 8.12833 14.1934 8.82031C12.9084 10.2041 10.8945 11.625 8.0625 11.625C5.2305 11.625 3.2166 10.2041 1.93164 8.82031C1.28912 8.12837 0.820644 7.43822 0.512695 6.9209C0.358483 6.66182 0.243215 6.44443 0.166016 6.29004C0.129053 6.21611 0.0703951 6.08886 0.0478516 6.04004L0.0449219 6.03418C-0.0156523 5.89278 -0.0146377 5.73224 0.0458984 5.59082L0.0478516 5.58496C0.0701847 5.5366 0.128908 5.40918 0.166016 5.33496C0.243215 5.18057 0.358483 4.96318 0.512695 4.7041C0.820644 4.18678 1.28912 3.49663 1.93164 2.80469C3.2166 1.42093 5.2305 0 8.0625 0ZM8.33984 2.96484C8.21083 2.76212 7.91417 2.76212 7.78516 2.96484L7.41211 3.55078C6.99938 4.19931 6.44931 4.74938 5.80078 5.16211L5.21484 5.53516C5.01212 5.66417 5.01212 5.96083 5.21484 6.08984L5.80078 6.46289C6.44931 6.87562 6.99938 7.42569 7.41211 8.07422L7.78516 8.66016C7.91417 8.86288 8.21083 8.86288 8.33984 8.66016L8.71289 8.07422C9.12562 7.42569 9.67569 6.87562 10.3242 6.46289L10.9102 6.08984C11.1129 5.96083 11.1129 5.66417 10.9102 5.53516L10.3242 5.16211C9.67569 4.74938 9.12562 4.19931 8.71289 3.55078L8.33984 2.96484Z" fill="#EB6DF7"/>
              </svg>
            </div>
            <span className="font-space-grotesk text-[14px] font-medium leading-[120%] tracking-[0.14px] uppercase text-[#636977]">
              Calculator
            </span>
          </div>

          {/* Heading and Description */}
          <div className="flex flex-col items-center gap-4 w-full">
            <h2 className="font-instrument-sans text-[48px] font-medium leading-[120%] tracking-[-0.96px] text-[#05011C] text-center">
              See Your College Chances in{" "}
              <span className="font-playfair italic bg-gradient-to-r from-[#6459E7] via-[#F44DE1] to-[#F16D6F] bg-clip-text text-transparent">
                30 seconds
              </span>
            </h2>
            <p className="font-instrument-sans text-[18px] font-normal leading-[160%] text-[#636977] text-center max-w-[650px]">
              Orbit AI analyzes your GPA, test scores, and profile to show your admission likelihood—plus potential scholarships you could win.
            </p>
          </div>
        </div>

        {/* Calculator Section */}
        <div className="flex items-center gap-[60px] p-10 rounded-[24px] bg-[#E3EAF1]">
          {/* Left Form Card */}
          <div className="w-[411px] flex flex-col justify-center items-center gap-6 p-5 rounded-2xl bg-gradient-to-b from-[#F2FBFF] to-[#FEF7F1]">
            {/* Course Selection */}
            <div className="flex flex-col items-start gap-2 w-full">
              <label className="font-instrument-sans text-base font-normal leading-[160%] text-[#636977] w-full">
                Choose Course
              </label>
              <div className="flex p-1 justify-center items-center w-full rounded-lg bg-[#E3EAF1]">
                <button
                  onClick={() => setSelectedCourse("MBA")}
                  className={`flex-1 px-[21px] py-[7px] rounded-[4px] transition-all ${
                    selectedCourse === "MBA"
                      ? "bg-[#F6F6F6] border border-[#EB6DF7]"
                      : "bg-transparent border border-transparent"
                  }`}
                >
                  <span
                    className={`font-instrument-sans text-xl font-medium leading-[130%] ${
                      selectedCourse === "MBA" ? "text-[#EB6DF7]" : "text-[#636977]"
                    }`}
                  >
                    MBA
                  </span>
                </button>
                <button
                  onClick={() => setSelectedCourse("Undergrad")}
                  className={`flex-1 px-[21px] py-[7px] rounded-lg transition-all ${
                    selectedCourse === "Undergrad"
                      ? "bg-[#F6F6F6] border border-[#EB6DF7]"
                      : "bg-transparent border border-transparent"
                  }`}
                >
                  <span
                    className={`font-instrument-sans text-xl font-normal leading-[130%] ${
                      selectedCourse === "Undergrad" ? "text-[#EB6DF7]" : "text-[#636977]"
                    }`}
                  >
                    Undergrad
                  </span>
                </button>
              </div>
            </div>

            {/* Form Inputs */}
            <div className="flex flex-col items-start gap-4 w-full">
              {/* College Search */}
              <div className="flex flex-col items-start gap-2 w-full">
                <label className="font-instrument-sans text-base font-normal leading-[160%] text-[#636977] w-full">
                  Select desired college
                </label>
                <div className="flex items-center gap-[10px] px-5 py-3 w-full rounded-[40px] border border-[#EAEAEA]">
                  <Search className="w-6 h-6 text-[#636977]" />
                  <input
                    type="text"
                    placeholder="Search expected college..."
                    className="font-instrument-sans text-base font-normal leading-[122%] text-[#636977] bg-transparent border-none outline-none w-full placeholder:text-[#636977]"
                  />
                </div>
              </div>

              {/* GPA Input */}
              <div className="flex flex-col items-start gap-2 w-full">
                <label className="font-instrument-sans text-base font-normal leading-[160%] text-[#636977] w-full">
                  Your GPA
                </label>
                <div className="flex items-center gap-[10px] px-5 py-3 w-full rounded-[30px] border border-[#EAEAEA]">
                  <input
                    type="text"
                    defaultValue="3.2"
                    className="font-instrument-sans text-base font-normal leading-[122%] text-[#616B69] bg-transparent border-none outline-none w-full"
                  />
                </div>
              </div>

              {/* GMAT Score Input */}
              <div className="flex flex-col items-start gap-2 w-full">
                <label className="font-instrument-sans text-base font-normal leading-[160%] text-[#636977] w-full">
                  Your GMAT Score
                </label>
                <div className="flex items-center gap-[10px] px-5 py-3 w-full rounded-[40px] border border-[#EAEAEA]">
                  <input
                    type="text"
                    defaultValue="3"
                    className="font-instrument-sans text-lg font-medium leading-[122%] text-[#616B69] bg-transparent border-none outline-none w-full"
                  />
                </div>
              </div>
            </div>

            {/* CTA Button */}
            <button className="relative flex h-[52px] px-6 py-[13px] justify-center items-center gap-2 w-full rounded-2xl border-[1.5px] border-white/12 bg-[#632EE5] shadow-[0_9px_12px_0_rgba(14,18,27,0.02)] overflow-hidden">
              {/* Glow effect */}
              <div className="absolute bottom-[-48px] left-[57px] w-[257px] h-[46px] rounded-[257px] opacity-80 bg-white blur-[36px]" />
              
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path fillRule="evenodd" clipRule="evenodd" d="M12.9631 1.92969C14.7291 1.93252 16.1542 1.95238 17.3015 2.09119C18.6648 2.25614 19.7498 2.59986 20.6098 3.37387C21.4811 4.15805 21.8785 5.16486 22.0672 6.42758C22.2493 7.64706 22.2493 9.20456 22.2493 11.167L22.2493 13.6372C22.2483 15.3915 22.2353 16.8052 22.0672 17.9308C21.8785 19.1936 21.4811 20.2004 20.6098 20.9846C19.7498 21.7586 18.6648 22.1023 17.3015 22.2673C16.1542 22.4061 14.7291 22.4259 12.9631 22.4288H11.0356C9.2695 22.4259 7.84451 22.4061 6.6972 22.2673C5.33395 22.1023 4.24887 21.7586 3.38885 20.9846C2.51753 20.2004 2.12009 19.1936 1.93146 17.9308C1.77734 16.899 1.75365 15.6252 1.75 14.0687V10.2898C1.75365 8.73334 1.77734 7.45945 1.93146 6.42758C2.12009 5.16486 2.51753 4.15805 3.38885 3.37387C4.24887 2.59986 5.33395 2.25614 6.6972 2.09119C7.84451 1.95238 9.2695 1.93252 11.0356 1.92969H12.9631ZM17.9993 16.9292H13.9993C13.5851 16.9292 13.2493 17.265 13.2493 17.6792C13.2493 18.0934 13.5851 18.4292 13.9993 18.4292H17.9993C18.4135 18.4292 18.7493 18.0934 18.7493 17.6792C18.7493 17.265 18.4135 16.9292 17.9993 16.9292ZM7.02966 13.6489C6.73677 13.356 6.26188 13.356 5.96899 13.6489C5.6761 13.9418 5.6761 14.4166 5.96899 14.7095L7.18866 15.9292L5.96899 17.1489C5.6761 17.4418 5.6761 17.9166 5.96899 18.2095C6.26188 18.5024 6.73677 18.5024 7.02966 18.2095L8.24933 16.9899L9.46899 18.2095C9.76188 18.5024 10.2368 18.5024 10.5297 18.2095C10.8226 17.9166 10.8226 17.4418 10.5297 17.1489L9.31 15.9292L10.5297 14.7095C10.8226 14.4166 10.8226 13.9418 10.5297 13.6489C10.2368 13.356 9.76188 13.356 9.46899 13.6489L8.24933 14.8685L7.02966 13.6489ZM17.9993 13.9292H13.9993C13.5851 13.9292 13.2493 14.265 13.2493 14.6792C13.2493 15.0934 13.5851 15.4292 13.9993 15.4292H17.9993C18.4135 15.4292 18.7493 15.0934 18.7493 14.6792C18.7493 14.265 18.4135 13.9292 17.9993 13.9292ZM15.9993 5.42923C15.5851 5.42923 15.2493 5.76502 15.2493 6.17923V7.42923H13.9993C13.5851 7.42923 13.2493 7.76502 13.2493 8.17923C13.2493 8.59344 13.5851 8.92923 13.9993 8.92923H15.2493V10.1792C15.2493 10.5934 15.5851 10.9292 15.9993 10.9292C16.4135 10.9292 16.7493 10.5934 16.7493 10.1792V8.92923H17.9993C18.4135 8.92923 18.7493 8.59344 18.7493 8.17923C18.7493 7.76502 18.4135 7.42923 17.9993 7.42923H16.7493V6.17923C16.7493 5.76502 16.4135 5.42923 15.9993 5.42923ZM9.99933 7.42923H5.99933C5.58512 7.42923 5.24933 7.76502 5.24933 8.17923C5.24933 8.59344 5.58512 8.92923 5.99933 8.92923H9.99933C10.4135 8.92923 10.7493 8.59344 10.7493 8.17923C10.7493 7.76502 10.4135 7.42923 9.99933 7.42923Z" fill="white"/>
              </svg>
              <span className="font-instrument-sans text-lg font-medium leading-[100%] tracking-[-0.36px] text-white text-center z-10">
                See Your Chances
              </span>
            </button>
          </div>

          {/* Right Results Card */}
          <div className="flex-1 flex flex-col justify-center items-center gap-6 p-[46px_41px] rounded-2xl bg-gradient-to-b from-[#EDF6FF] to-[#FFF2F6] shadow-[0_-15px_0_0_#632EE5]">
            <h3 className="font-instrument-sans text-2xl font-semibold leading-[122%] text-[#100E0E] text-center w-full">
              +85% Higher Chance of Admission
            </h3>

            {/* Circular Progress Chart */}
            <div className="relative w-[298px] h-[298px] flex flex-col justify-center items-center">
              <svg width="298" height="298" viewBox="0 0 298 298" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="149" cy="149" r="139" stroke="url(#paint0_linear)" strokeWidth="20"/>
                <mask id="path-2-inside-1" fill="white">
                  <path d="M279.152 197.845C284.315 199.783 286.96 205.556 284.681 210.577C273.198 235.88 254.834 257.535 231.596 273.011C205.582 290.338 174.778 299.045 143.543 297.9C112.308 296.755 82.2237 285.817 57.5476 266.633C32.8715 247.449 14.8532 220.99 6.04243 191.002C-2.76834 161.013 -1.92537 129.013 8.45206 99.53C18.8295 70.047 38.2158 44.5739 63.8677 26.7155C89.5196 8.85712 120.138 -0.482197 151.39 0.0191702C179.306 0.467017 206.465 8.74646 229.81 23.817C234.443 26.8076 235.341 33.094 232.047 37.5161C228.752 41.9382 222.516 42.8163 217.852 39.8739C197.891 27.2793 174.796 20.3657 151.07 19.9851C124.006 19.5509 97.491 27.6386 75.2769 43.1037C53.0627 58.5687 36.2745 80.628 27.2878 106.16C18.3011 131.692 17.5711 159.403 25.2011 185.373C32.8311 211.342 48.4347 234.255 69.8037 250.868C91.1728 267.481 117.225 276.954 144.274 277.945C171.323 278.936 197.999 271.396 220.527 256.392C240.277 243.238 255.962 224.93 265.938 203.54C268.269 198.543 273.989 195.908 279.152 197.845Z"/>
                </mask>
                <path d="M279.152 197.845C284.315 199.783 286.96 205.556 284.681 210.577C273.198 235.88 254.834 257.535 231.596 273.011C205.582 290.338 174.778 299.045 143.543 297.9C112.308 296.755 82.2237 285.817 57.5476 266.633C32.8715 247.449 14.8532 220.99 6.04243 191.002C-2.76834 161.013 -1.92537 129.013 8.45206 99.53C18.8295 70.047 38.2158 44.5739 63.8677 26.7155C89.5196 8.85712 120.138 -0.482197 151.39 0.0191702C179.306 0.467017 206.465 8.74646 229.81 23.817C234.443 26.8076 235.341 33.094 232.047 37.5161C228.752 41.9382 222.516 42.8163 217.852 39.8739C197.891 27.2793 174.796 20.3657 151.07 19.9851C124.006 19.5509 97.491 27.6386 75.2769 43.1037C53.0627 58.5687 36.2745 80.628 27.2878 106.16C18.3011 131.692 17.5711 159.403 25.2011 185.373C32.8311 211.342 48.4347 234.255 69.8037 250.868C91.1728 267.481 117.225 276.954 144.274 277.945C171.323 278.936 197.999 271.396 220.527 256.392C240.277 243.238 255.962 224.93 265.938 203.54C268.269 198.543 273.989 195.908 279.152 197.845Z" stroke="url(#paint1_linear)" strokeWidth="40" mask="url(#path-2-inside-1)"/>
                <text fill="#B46DF7" xmlSpace="preserve" style={{ whiteSpace: 'pre' }} fontFamily="Instrument Sans" fontSize="60" fontWeight="bold" letterSpacing="0em">
                  <tspan x="75.4355" y="170.35">+85%</tspan>
                </text>
                <defs>
                  <linearGradient id="paint0_linear" x1="142.792" y1="173.484" x2="76.4302" y2="17.7061" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#E24367" stopOpacity="0.04"/>
                    <stop offset="1" stopColor="#2D82B3" stopOpacity="0.3"/>
                  </linearGradient>
                  <linearGradient id="paint1_linear" x1="0" y1="0" x2="317.621" y2="22.6314" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#6459E7"/>
                    <stop offset="0.502221" stopColor="#F44DE1"/>
                    <stop offset="1" stopColor="#F16D6F"/>
                  </linearGradient>
                </defs>
              </svg>
            </div>

            <p className="font-instrument-sans text-lg font-medium leading-[122%] text-[#636977] text-center w-[186.674px]">
              Estimated $10,000+ in Scholarships Saved
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ChanceCalculator;
