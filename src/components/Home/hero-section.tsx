'use client';

import dynamic from 'next/dynamic';
import { Suspense, useEffect, useRef } from 'react';

const Spline = dynamic(() => import('@splinetool/react-spline'), {
  ssr: false,
  loading: () => <div className="absolute inset-0 bg-[#11111A]" />
});

const HeroSection = () => {
  const splineWrapperRef = useRef(null);
  const roRef = useRef(null);
  const resizeTimerRef = useRef(null);

  // useEffect(() => {
  //   const container = splineWrapperRef.current;
  //   if (!container) return;

  //   const fitSplineCanvasToContainer = () => {
  //     const canvas = container.querySelector('canvas');
  //     if (!canvas) return;

  //     const dpr = window.devicePixelRatio || 1;
  //     const logicalW = Math.max(1, Math.floor(container.clientWidth));
  //     const logicalH = Math.max(1, Math.floor(container.clientHeight));
  //     const pixelW = Math.max(1, Math.floor(logicalW * dpr));
  //     const pixelH = Math.max(1, Math.floor(logicalH * dpr));

  //     if (canvas.width !== pixelW || canvas.height !== pixelH) {
  //       canvas.width = pixelW;
  //       canvas.height = pixelH;
  //       canvas.style.width = `${logicalW}px`;
  //       canvas.style.height = `${logicalH}px`;

  //       // Force Spline to re-render
  //       window.dispatchEvent(new Event('resize'));
  //     }
  //   };

  //   const debouncedFit = () => {
  //     if (resizeTimerRef.current) clearTimeout(resizeTimerRef.current);
  //     resizeTimerRef.current = setTimeout(() => {
  //       fitSplineCanvasToContainer();
  //       resizeTimerRef.current = null;
  //     }, 80);
  //   };

  //   // initial render fix
  //   fitSplineCanvasToContainer();

  //   // watch container resize
  //   roRef.current = new ResizeObserver(() => debouncedFit());
  //   roRef.current.observe(container);

  //   // watch for DPI changes (moving window between screens)
  //   const mql = window.matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`);
  //   const handleDPRChange = () => debouncedFit();
  //   mql.addEventListener?.('change', handleDPRChange);

  //   return () => {
  //     if (roRef.current) roRef.current.disconnect();
  //     if (resizeTimerRef.current) clearTimeout(resizeTimerRef.current);
  //     mql.removeEventListener?.('change', handleDPRChange);
  //   };
  // }, []);

  return (
    <div className="flex w-full flex-col items-end bg-[#11111A] relative overflow-visible">
      <div className="flex min-h-160 sm:min-h-200 lg:h-350 sm:px-6 flex-col items-center gap-6 sm:gap-10 self-stretch relative overflow-visible">

        {/* Spline Background Animation */}
        <div className="absolute inset-0 w-full h-full overflow-hidden">
          <div ref={splineWrapperRef} className="absolute inset-0 w-full h-full">
            <Suspense fallback={<div className="absolute inset-0 bg-[#11111A]" />}>
              <Spline
                scene="/spline/Galaxy Infographic.spline"
                className="spline absolute inset-0 w-full h-full"
                style={{
                  width: '100%',
                  height: '100%',
                  pointerEvents: 'none',
                  bottom: '1.25rem'
                }}
              />
            </Suspense>

            <div
              className="absolute inset-0 w-full h-full"
              style={{
                background: 'linear-gradient(179deg, rgba(0, 0, 0, 0.00) -9.49%, rgba(0, 0, 0, 0.70) 94.65%)',
                pointerEvents: 'none'
              }}
            />
          </div>
        </div>

        {/* CONTENT BELOW (UNCHANGED) */}
        <div className="flex pt-12 sm:pt-24 lg:pt-[10.125rem] px-4 sm:px-6 pb-6 flex-col items-center gap-6 sm:gap-10 self-stretch relative z-0 overflow-visible">

          <div className="flex flex-col items-center gap-4 self-stretch max-w-6xl mx-auto">
            <div className="flex py-1 pr-4 pl-1 items-center gap-2 rounded-full border border-[#E3EAF1] bg-white backdrop-blur-[0.0625rem]">
              <div className="flex w-[1.75rem] h-[1.75rem] p-1.5 justify-center items-center gap-1.5 rounded-2xl border border-[rgba(255,255,255,0.12)]"
                   style={{ background: 'linear-gradient(180deg, rgba(255,255,255,0.16) 0%, rgba(255,255,255,0.00) 100%), #EB6DF7' }}>
                <svg className="w-[1rem] h-[1rem]" viewBox="0 0 16 16" fill="none">
                  <path d="M10.6785 1.55009C11.0284 1.60232 11.4093 1.72866 11.6277 2.10692C11.8455 2.48424 11.7659 2.87744 11.6379 3.20757C11.5147 3.52527 11.2962 3.90955 11.0417 4.35709L10.3077 5.64834C10.1689 5.89253 10.0795 6.0505 10.0226 6.17157C9.97989 6.26243 9.97203 6.29966 9.97079 6.30582C9.97295 6.37987 10.012 6.44671 10.0729 6.4844C10.0795 6.48652 10.1156 6.49765 10.2123 6.50521C10.3448 6.51557 10.5458 6.51593 10.8257 6.51593C11.1515 6.51592 11.4249 6.51592 11.6382 6.53225C11.8443 6.54804 12.0871 6.58308 12.2907 6.71838C12.6859 6.98109 12.8915 7.44994 12.8194 7.91822C12.7823 8.15909 12.6455 8.36228 12.5185 8.52622C12.3872 8.69567 12.2034 8.89892 11.9841 9.14141L8.25634 13.2635C7.91437 13.6416 7.6265 13.96 7.39229 14.1642C7.27321 14.268 7.13254 14.3747 6.97556 14.4384C6.80263 14.5086 6.5745 14.5384 6.34791 14.4203C6.12181 14.3025 6.01557 14.0991 5.97331 13.9183C5.93483 13.7536 5.9404 13.5773 5.95616 13.4197C5.98714 13.1099 6.07996 12.69 6.19032 12.1909L6.65582 10.0851C6.74816 9.66744 6.80451 9.40688 6.81893 9.21614C6.83871 9.05892 6.70157 8.99149 6.63052 8.97743C6.44284 8.9503 6.17825 8.94905 5.75235 8.94905L5.40831 8.94906C4.94638 8.94909 4.54428 8.94912 4.23356 8.90284C3.90484 8.85387 3.55293 8.73626 3.33193 8.39441C3.11146 8.05337 3.14747 7.68416 3.2361 7.36363C3.32008 7.05991 3.48324 6.69095 3.67102 6.26629L4.90453 3.47632C5.07825 3.08338 5.22432 2.75297 5.37329 2.49427C5.53118 2.22011 5.7136 1.98697 5.98011 1.81287C6.24679 1.63865 6.53333 1.56556 6.84739 1.5318C7.14339 1.49998 7.50337 1.49999 7.93089 1.5H9.38942C9.90183 1.49997 10.3425 1.49994 10.6785 1.55009Z" fill="white" />
                </svg>
              </div>

              <div className="text-[#636977] font-space-grotesk text-xs sm:text-sm font-medium leading-[120%] tracking-[0.00875rem] uppercase">
                30k+ students worldwide
              </div>
            </div>

            <div className="flex flex-col items-center gap-4 sm:gap-5 self-stretch">
              <h1 className="self-stretch text-[#F6F6F6] text-center font-playfair text-4xl sm:text-5xl lg:text-[4.25rem] italic font-normal leading-[110%] tracking-[-0.08rem] sm:tracking-[-0.1275rem] px-4">
                <span className="font-instrument-sans not-italic font-medium">Elevate Your College Journey</span>
                <br />
                <span className="font-instrument-sans not-italic font-medium">With Smarter </span>
                <span className="bg-gradient-to-r from-[#6459E7] via-[#F44DE1] to-[#F16D6F] bg-clip-text text-transparent">AI Guidance</span>
              </h1>

              <p className="max-w-[48.334rem] text-[#E0E0E0] text-center font-instrument-sans text-base sm:text-lg lg:text-xl font-normal leading-[160%] px-4">
                Deliver personalized college counseling powered by AI—helping you discover best-fit schools, craft standout applications, and unlock scholarship opportunities.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-6">
            <button className="cta-primary-button relative flex h-[3.25rem] w-full sm:w-auto px-6 justify-center items-center gap-2 rounded-2xl border-[0.09375rem] border-[rgba(255,255,255,0.12)] overflow-hidden transition-all hover:scale-105 hover:shadow-xl"
                    style={{ background: 'linear-gradient(180deg, rgba(255, 255, 255, 0.16) 0%, rgba(255, 255, 255, 0.00) 100%), #632EE5', boxShadow: '0 0.5625rem 0.75rem 0 rgba(14, 18, 27, 0.02)' }}>
              {/* Glow effect */}
              <svg className="glow-effect absolute left-[-2.4375rem] bottom-[-3rem] w-[16.0625rem] h-[2.875rem] opacity-80" width="179" height="52" viewBox="0 0 179 52" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ filter: 'blur(2.25rem)' }}>
                <ellipse cx="89.5" cy="77" rx="128.5" ry="23" fill="white" opacity="0.8"/>
              </svg>

              {/* Lightning icon */}
              <svg className="w-[1.25rem] h-[1.25rem] relative" width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M10.8333 1.66667L3.41121 10.5732C3.12054 10.922 2.9752 11.0964 2.97298 11.2437C2.97105 11.3718 3.02811 11.4936 3.12771 11.5741C3.24229 11.6667 3.46931 11.6667 3.92336 11.6667H10L9.16666 18.3333L16.5888 9.42679C16.8795 9.07798 17.0248 8.90358 17.027 8.75629C17.0289 8.62824 16.9719 8.50642 16.8723 8.42593C16.7577 8.33334 16.5307 8.33334 16.0766 8.33334H10L10.8333 1.66667Z" fill="white" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>

              <span className="button-text-primary text-white text-center font-instrument-sans text-lg font-medium leading-[100%] tracking-[-0.0225rem] relative">
                Sign Up Now
              </span>
            </button>

            <button className="cta-secondary-button flex w-full sm:w-auto px-6 py-[0.8125rem] justify-center items-center gap-1 rounded-2xl border border-[#DCE5ED] bg-white transition-all hover:bg-gray-50"
                    style={{ boxShadow: '0 0 0 0.0625rem rgba(225, 228, 234, 0.60)' }}>
              <span className="button-text-secondary text-[#676E80] text-center font-instrument-sans text-lg font-medium leading-[100%] capitalize">
                How it works
              </span>
            </button>
          </div>

          <div className="h-120 pt-30 sm:h-160 lg:h-256 self-stretch rounded-[1.875rem] border border-[rgba(255,255,255,0.00)] bg-[rgba(255,255,255,0.08)] backdrop-blur-[1.091rem] mx-4 relative z-10" />
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
