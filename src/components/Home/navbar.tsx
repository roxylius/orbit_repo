"use client";
import Image from 'next/image';
import Lottie from 'lottie-react';
import lottieIcon from '../../../public/animations/lottieIcon.json';

const Navbar = () => {
  return (
    <div className="flex px-4 sm:px-6 py-4 sm:py-6 flex-col items-start gap-2.5 w-full">
      <nav className="shadow-md flex px-3 sm:px-4 py-3 sm:py-4 flex-col justify-center items-center self-stretch rounded-xl border border-[#E1E4EA] bg-white">
        <div className="flex flex-col lg:flex-row justify-between items-center self-stretch gap-4 lg:gap-0">
          {/* Logo */}
          <div className="flex pr-0 lg:pr-9 items-center">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-0">
                <Lottie 
                  className="w-[3rem]" 
                  animationData={lottieIcon}
                  loop={true}
                />
                <div className="text-[#100E0E] font-playfair text-[1.375rem] sm:text-2xl font-medium leading-[100%] tracking-[-0.065rem]">
                  Find my Orbit
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Links - Hidden on mobile */}
          <div className="hidden lg:flex items-center gap-6 xl:gap-10">
            <div className="flex justify-center items-center gap-1 rounded-3xl cursor-pointer hover:opacity-70 transition-opacity">
              <div className="text-[#676E80] text-center font-instrument-sans text-sm font-medium leading-[100%] capitalize">
                Home
              </div>
            </div>
            <div className="flex justify-center items-center gap-1.5 rounded-3xl cursor-pointer hover:opacity-70 transition-opacity">
              <div className="text-[#676E80] text-center font-instrument-sans text-sm font-medium leading-[100%] capitalize">
                How it works
              </div>
            </div>
            <div className="flex justify-center items-center gap-1 rounded-3xl cursor-pointer hover:opacity-70 transition-opacity">
              <div className="text-[#676E80] text-center font-instrument-sans text-sm font-medium leading-[100%] capitalize">
                Products
              </div>
            </div>
            <div className="flex justify-center items-center gap-1.5 rounded-3xl cursor-pointer hover:opacity-70 transition-opacity">
              <div className="text-[#676E80] text-center font-instrument-sans text-sm font-medium leading-[100%] capitalize">
                Pricing Plan
              </div>
            </div>
            <div className="flex justify-center items-center gap-1.5 rounded-3xl cursor-pointer hover:opacity-70 transition-opacity">
              <div className="text-[#676E80] text-center font-instrument-sans text-sm font-medium leading-[100%] capitalize">
                Contact
              </div>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex w-full lg:w-60 justify-center lg:justify-end items-center gap-3 sm:gap-4">
            <button className="flex py-[0.8125rem] px-3 sm:px-4 justify-center items-center gap-1 rounded-xl border border-[#DCE5ED] bg-white shadow-[0_0_0_0.0625rem_rgba(225,228,234,0.60)] hover:shadow-md transition-shadow">
              <div className="text-[#676E80] text-center font-instrument-sans text-sm font-medium leading-[100%] tracking-[-0.00875rem]">
                Log In
              </div>
            </button>
            <button className="flex py-3 px-3 sm:px-4 justify-center items-center gap-2 rounded-xl border border-[rgba(255,255,255,0.12)] bg-[#100E0E] relative overflow-hidden hover:scale-105 transition-transform">
              <div className="absolute left-[1.3125rem] -bottom-[2.0625rem] w-[5.625rem] h-[2.0625rem] bg-white blur-[2.25rem] opacity-100" />
              <svg className="w-[1rem] h-[1rem] relative z-10" width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M8.66723 1.33333L2.72953 8.45856C2.49699 8.73761 2.38072 8.87713 2.37894 8.99497C2.3774 9.09741 2.42305 9.19486 2.50273 9.25926C2.59439 9.33333 2.77601 9.33333 3.13925 9.33333H8.00056L7.33389 14.6667L13.2716 7.54143C13.5041 7.26238 13.6204 7.12286 13.6222 7.00502C13.6237 6.90258 13.5781 6.80512 13.4984 6.74073C13.4067 6.66666 13.2251 6.66666 12.8619 6.66666H8.00056L8.66723 1.33333Z" fill="white" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
              <div className="text-white font-instrument-sans text-sm font-medium leading-[100%] tracking-[-0.00875rem] relative z-10">
                Try For Free
              </div>
            </button>
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
