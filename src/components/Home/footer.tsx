"use client";

import React from "react";
import { Instagram, Linkedin, Facebook, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";

const Footer: React.FC = () => {
  return (
    <>
      {/* CTA Section */}
      <section className="w-full bg-white px-4 sm:px-8 lg:px-20 py-10 lg:py-0">
        <div className="max-w-[1440px] mx-auto flex flex-col lg:flex-row justify-between items-center gap-6 lg:pt-10 lg:pb-20">
          <h2 className="text-[32px] sm:text-[40px] lg:text-[48px] font-medium font-instrument-sans text-[#100E0E] leading-[100%] tracking-[-0.04em] text-center lg:text-left flex-1">
            Let&apos;s Simplify College Admissions
          </h2>

          <div className="flex flex-col sm:flex-row items-center gap-6">
            <button className="relative flex h-[52px] px-6 justify-center items-center gap-2 rounded-2xl border border-white/10 bg-gradient-to-b from-white/16 to-white/0 bg-[#632EE5] shadow-[0_9px_12px_0_rgba(14,18,27,0.02)] overflow-hidden group hover:shadow-lg transition-all">
              <div className="absolute bottom-[-48px] left-[-59px] w-[257px] h-[46px] rounded-full bg-white opacity-80 blur-[36px]" />
              <Zap className="w-5 h-5 text-white fill-white relative z-10" />
              <span className="text-white text-center font-instrument-sans text-[18px] font-medium leading-[100%] tracking-[-0.02em] relative z-10">
                Sign Up
              </span>
            </button>

            <button className="flex h-[52px] px-6 justify-center items-center gap-1 rounded-2xl border border-[#DCE5ED] bg-white shadow-[0_0_0_1px_rgba(225,228,234,0.60)] hover:bg-gray-50 transition-all">
              <span className="text-[#676E80] text-center font-instrument-sans text-[18px] font-medium leading-[100%]">
                See How It Works?
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* Footer Section */}
      <footer className="w-full bg-gradient-to-b from-[#FFFFFF] to-[#7E52E9] px-4 sm:px-8 lg:px-20 pt-[60px] pb-[34px]">
        <div className="max-w-[1440px] mx-auto">
          <div className="flex flex-col gap-16">
            {/* Main Content */}
            <div className="flex flex-col lg:flex-row items-start gap-12 lg:gap-20">
              {/* Brand Section */}
              <div className="flex flex-col items-start gap-4 w-full lg:w-[292px]">
                {/* Logo */}
                <svg
                  className="w-[142px] h-5"
                  viewBox="0 0 142 20"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M124.866 1.34085V0.260742H141.173V1.34085H133.73V19.3303H132.309V1.34085H124.866Z"
                    fill="black"
                  />
                  <path
                    d="M106.556 0.260742V19.3303H105.135V0.260742H106.556Z"
                    fill="black"
                  />
                  <path
                    d="M71.4216 19.3303V0.260742H78.9784C80.3875 0.260742 81.5769 0.46559 82.5466 0.875287C83.5163 1.28498 84.2512 1.85918 84.7512 2.59787C85.2588 3.33657 85.5125 4.19631 85.5125 5.1771C85.5125 5.94683 85.361 6.62966 85.058 7.22558C84.755 7.8215 84.3307 8.315 83.7853 8.70608C83.2474 9.09094 82.6148 9.35787 81.8875 9.50685V9.61858C82.6906 9.66824 83.4368 9.89792 84.1262 10.3076C84.8156 10.7111 85.3686 11.2605 85.7853 11.9557C86.2095 12.651 86.4216 13.461 86.4216 14.386C86.4216 15.3605 86.1641 16.2203 85.6489 16.9652C85.1413 17.7039 84.38 18.2843 83.3648 18.7064C82.3497 19.1223 81.0921 19.3303 79.5921 19.3303H71.4216ZM72.8421 18.2501H79.5921C81.3421 18.2501 82.6868 17.8901 83.6262 17.17C84.5731 16.45 85.0466 15.5219 85.0466 14.386C85.0466 13.5852 84.8156 12.8682 84.3534 12.2351C83.8989 11.6019 83.2663 11.1022 82.4557 10.7359C81.6451 10.3635 80.7057 10.1773 79.6375 10.1773H72.8421V18.2501ZM72.8421 9.11577H79.4671C80.4595 9.11577 81.3004 8.93886 81.9898 8.58503C82.6868 8.2312 83.2171 7.75633 83.5807 7.1604C83.9519 6.56448 84.1375 5.90338 84.1375 5.1771C84.1375 3.99767 83.6906 3.06344 82.7966 2.3744C81.9027 1.68537 80.63 1.34085 78.9784 1.34085H72.8421V9.11577Z"
                    fill="black"
                  />
                  <path
                    d="M38.3643 19.3303V0.260742H45.5347C47.0044 0.260742 48.2696 0.496628 49.3302 0.968399C50.3908 1.44017 51.2052 2.09506 51.7733 2.93308C52.3415 3.76489 52.6256 4.73326 52.6256 5.8382C52.6256 6.93073 52.3415 7.89289 51.7733 8.7247C51.2052 9.5503 50.3908 10.1959 49.3302 10.6614C48.2771 11.127 47.0158 11.3598 45.5461 11.3598H39.1256V10.2704H45.512C46.709 10.2704 47.7317 10.0873 48.5802 9.72101C49.4287 9.35476 50.0802 8.84264 50.5347 8.18465C50.9893 7.52044 51.2165 6.73829 51.2165 5.8382C51.2165 4.9319 50.9893 4.14355 50.5347 3.47313C50.0802 2.79651 49.4249 2.27198 48.5688 1.89953C47.7203 1.52708 46.6976 1.34085 45.5006 1.34085H39.7847V19.3303H38.3643ZM47.9211 10.6894L53.6483 19.3303H52.012L46.3188 10.6894H47.9211Z"
                    fill="black"
                  />
                  <path
                    d="M19.6932 9.79547C19.6932 11.7633 19.2765 13.4827 18.4432 14.9539C17.6098 16.4189 16.4508 17.558 14.9659 18.3712C13.4886 19.1843 11.7841 19.5909 9.85227 19.5909C7.91288 19.5909 6.20076 19.1843 4.71591 18.3712C3.23864 17.5518 2.08333 16.4096 1.25 14.9446C0.416667 13.4734 0 11.757 0 9.79547C0 7.82769 0.416667 6.11131 1.25 4.64633C2.09091 3.18135 3.25 2.04227 4.72727 1.22909C6.20455 0.409696 7.91288 0 9.85227 0C11.7841 0 13.4886 0.406593 14.9659 1.21978C16.4508 2.03296 17.6098 3.17515 18.4432 4.64633C19.2765 6.11131 19.6932 7.82769 19.6932 9.79547ZM18.3068 9.79547C18.3068 8.02633 17.9432 6.49307 17.2159 5.1957C16.4962 3.89832 15.5 2.89581 14.2273 2.18815C12.9545 1.47429 11.4962 1.11735 9.85227 1.11735C8.20833 1.11735 6.75 1.47118 5.47727 2.17884C4.20455 2.88029 3.20455 3.88281 2.47727 5.18639C1.75758 6.48376 1.39773 8.02012 1.39773 9.79547C1.39773 11.5522 1.75379 13.0824 2.46591 14.3859C3.18561 15.6833 4.18182 16.6889 5.45455 17.4028C6.72727 18.1167 8.19318 18.4736 9.85227 18.4736C11.4962 18.4736 12.9545 18.1198 14.2273 17.4121C15.5 16.6982 16.4962 15.6926 17.2159 14.3952C17.9432 13.0979 18.3068 11.5646 18.3068 9.79547Z"
                    fill="black"
                  />
                  <circle
                    cx="4"
                    cy="4"
                    r="3.5"
                    fill="black"
                    stroke="#E0E0E0"
                  />
                </svg>

                {/* Company Info */}
                <div className="flex flex-col items-start gap-3">
                  <p className="text-[#1A1A1A] font-instrument-sans text-base leading-[150%]">
                    AI College Application Guide
                  </p>
                  <p className="text-[#1A1A1A] font-instrument-sans text-base leading-[150%]">
                    Orbital Hitech pvt ltd
                  </p>
                </div>

                {/* Social Icons */}
                <div className="flex items-end gap-3">
                  <a
                    href="#"
                    className="w-6 h-6 flex justify-center items-center hover:opacity-70 transition-opacity"
                    aria-label="Instagram"
                  >
                    <Instagram className="w-[21px] h-[21px] text-[#262626] fill-[#262626]" />
                  </a>
                  <a
                    href="#"
                    className="w-6 h-6 flex justify-center items-center hover:opacity-70 transition-opacity"
                    aria-label="LinkedIn"
                  >
                    <Linkedin className="w-[21px] h-[21px] text-[#262626] fill-[#262626]" />
                  </a>
                  <a
                    href="#"
                    className="w-6 h-6 flex justify-center items-center hover:opacity-70 transition-opacity"
                    aria-label="Twitter"
                  >
                    <svg
                      className="w-6 h-6"
                      viewBox="0 0 24 24"
                      fill="none"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        fillRule="evenodd"
                        clipRule="evenodd"
                        d="M2.33223 2.65856C2.46045 2.40779 2.71836 2.25 3 2.25H8C8.24083 2.25 8.46701 2.36565 8.60801 2.56088L13.544 9.39534L20.4697 2.46967C20.7626 2.17678 21.2374 2.17678 21.5303 2.46967C21.8232 2.76256 21.8232 3.23744 21.5303 3.53033L14.4336 10.6271L21.608 20.5609C21.7729 20.7892 21.796 21.0907 21.6678 21.3414C21.5396 21.5922 21.2817 21.75 21 21.75H16C15.7592 21.75 15.533 21.6344 15.392 21.4391L10.456 14.6047L3.53033 21.5303C3.23744 21.8232 2.76257 21.8232 2.46967 21.5303C2.17678 21.2374 2.17678 20.7626 2.46967 20.4697L9.56641 13.3729L2.39199 3.43912C2.22709 3.21079 2.20401 2.90933 2.33223 2.65856ZM4.46682 3.75L16.3835 20.25H19.5332L7.61652 3.75H4.46682Z"
                        fill="#262626"
                      />
                    </svg>
                  </a>
                  <a
                    href="#"
                    className="w-6 h-6 flex justify-center items-center hover:opacity-70 transition-opacity"
                    aria-label="Facebook"
                  >
                    <Facebook className="w-[21px] h-[21px] text-[#262626] fill-[#262626]" />
                  </a>
                </div>
              </div>

              {/* Link Blocks */}
              <div className="flex flex-col md:flex-row items-start gap-8 md:gap-8 flex-1 w-full">
                {/* Product */}
                <div className="flex flex-col items-start gap-4 flex-1">
                  <h3 className="text-black font-instrument-sans text-xl font-medium leading-[140%]">
                    Product
                  </h3>
                  <div className="flex flex-col items-start gap-3 w-full">
                    <a
                      href="#"
                      className="text-[#1A1A1A] font-instrument-sans text-base leading-[160%] hover:text-black transition-colors"
                    >
                      Right Fit Match: Undergrad
                    </a>
                    <a
                      href="#"
                      className="text-[#1A1A1A] font-instrument-sans text-base leading-[160%] hover:text-black transition-colors"
                    >
                      Right Fit Match: MBA
                    </a>
                    <a
                      href="#"
                      className="text-[#1A1A1A] font-instrument-sans text-base leading-[160%] hover:text-black transition-colors"
                    >
                      AI Resume Reviewer
                    </a>
                    <a
                      href="#"
                      className="text-[#1A1A1A] font-instrument-sans text-base leading-[160%] hover:text-black transition-colors"
                    >
                      AI Essay Editor
                    </a>
                    <a
                      href="#"
                      className="text-[#1A1A1A] font-instrument-sans text-base leading-[160%] hover:text-black transition-colors"
                    >
                      Mentor Marketplace
                    </a>
                    <a
                      href="#"
                      className="text-[#1A1A1A] font-instrument-sans text-base leading-[160%] hover:text-black transition-colors"
                    >
                      LOR Writer
                    </a>
                    <a
                      href="#"
                      className="text-[#1A1A1A] font-instrument-sans text-base leading-[160%] hover:text-black transition-colors"
                    >
                      Financial Aid
                    </a>
                    <a
                      href="#"
                      className="text-[#1A1A1A] font-instrument-sans text-base leading-[160%] hover:text-black transition-colors"
                    >
                      Application Planner
                    </a>
                    <a
                      href="#"
                      className="text-[#1A1A1A] font-instrument-sans text-base leading-[160%] hover:text-black transition-colors"
                    >
                      Scholarship Matcher
                    </a>
                    <a
                      href="#"
                      className="text-[#1A1A1A] font-instrument-sans text-base leading-[160%] hover:text-black transition-colors"
                    >
                      AI Counselor: Solvi
                    </a>
                  </div>
                </div>

                {/* Company */}
                <div className="flex flex-col items-start gap-4 flex-1">
                  <h3 className="text-black font-instrument-sans text-xl font-medium leading-[140%]">
                    Company
                  </h3>
                  <div className="flex flex-col items-start gap-3 w-full">
                    <a
                      href="#"
                      className="text-[#1A1A1A] font-instrument-sans text-base leading-[160%] hover:text-black transition-colors"
                    >
                      About Us
                    </a>
                    <a
                      href="#"
                      className="text-[#1A1A1A] font-instrument-sans text-base leading-[160%] hover:text-black transition-colors"
                    >
                      MBA Notion
                    </a>
                    <a
                      href="#"
                      className="text-[#1A1A1A] font-instrument-sans text-base leading-[160%] hover:text-black transition-colors"
                    >
                      Blog
                    </a>
                    <a
                      href="#"
                      className="text-[#1A1A1A] font-instrument-sans text-base leading-[160%] hover:text-black transition-colors"
                    >
                      Contact us
                    </a>
                    <a
                      href="#"
                      className="text-[#1A1A1A] font-instrument-sans text-base leading-[160%] hover:text-black transition-colors"
                    >
                      Pricing
                    </a>
                  </div>
                </div>

                {/* Community */}
                <div className="flex flex-col items-start gap-4 flex-1">
                  <h3 className="text-black font-instrument-sans text-xl font-medium leading-[140%]">
                    Community
                  </h3>
                  <div className="flex flex-col items-start gap-3 w-full">
                    <a
                      href="#"
                      className="text-[#1A1A1A] font-instrument-sans text-base leading-[160%] hover:text-black transition-colors"
                    >
                      Referral
                    </a>
                    <a
                      href="#"
                      className="text-[#1A1A1A] font-instrument-sans text-base leading-[160%] hover:text-black transition-colors"
                    >
                      Equitable Education
                    </a>
                    <a
                      href="#"
                      className="text-[#1A1A1A] font-instrument-sans text-base leading-[160%] hover:text-black transition-colors"
                    >
                      Join Community
                    </a>
                    <a
                      href="#"
                      className="text-[#1A1A1A] font-instrument-sans text-base leading-[160%] hover:text-black transition-colors"
                    >
                      Become a Mentor
                    </a>
                    <a
                      href="#"
                      className="text-[#1A1A1A] font-instrument-sans text-base leading-[160%] hover:text-black transition-colors"
                    >
                      Campus Ambassador
                    </a>
                    <a
                      href="#"
                      className="text-[#1A1A1A] font-instrument-sans text-base leading-[160%] hover:text-black transition-colors"
                    >
                      Counselor Fellowship
                    </a>
                    <a
                      href="#"
                      className="text-[#1A1A1A] font-instrument-sans text-base leading-[160%] hover:text-black transition-colors"
                    >
                      Persona Game
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Content */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
              <div className="flex flex-wrap items-center gap-8">
                <a
                  href="#"
                  className="text-[#E0E0E0] font-instrument-sans text-base leading-[150%] hover:text-white transition-colors"
                >
                  Terms of Service
                </a>
                <a
                  href="#"
                  className="text-[#E0E0E0] font-instrument-sans text-base leading-[150%] hover:text-white transition-colors"
                >
                  Privacy Policy
                </a>
                <a
                  href="#"
                  className="text-[#E0E0E0] font-instrument-sans text-base leading-[150%] hover:text-white transition-colors"
                >
                  Refund
                </a>
              </div>
              <p className="text-[#E0E0E0] font-instrument-sans text-sm leading-[150%]">
                © 2025 Orbit. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
