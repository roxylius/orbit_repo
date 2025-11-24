"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const stepsData = [
  {
    id: 1,
    icon: "/images/file_icon/step1.svg",
    title: "Step 1: Discover Your Best-Fit Colleges",
    description: "Answer a few quick questions, and our Right Fit Matcher finds schools that align with your goals, interests, and strengths.",
    iconBg: "bg-[#EB6DF7]",
  },
  {
    id: 2,
    icon: "/images/file_icon/step2.svg",
    title: "Step 2: Unlock Scholarships That Match You",
    description: "Use the Scholarship Matcher to instantly see opportunities tailored to your profile, so you never miss funding.",
    iconBg: "bg-[#EB6DF7]",
  },
  {
    id: 3,
    icon: "/images/file_icon/step3.svg",
    title: "Step 3: Perfect Your Applications",
    description: "Polish essays with the AI Essay Editor, refine resumes with the AI Resume Editor, and get tailored feedback to stand out.",
    iconBg: "bg-[#EB6DF7]",
  },
  {
    id: 4,
    icon: "/images/file_icon/step4.svg",
    title: "Step 4: Apply with Confidence",
    description: "Plan deadlines, organize documents, and track progress with the Application Planner—your entire journey managed in one place.",
    iconBg: "bg-[#EB6DF7]",
  },
];

const StepsSection = () => {
  const [activeStep, setActiveStep] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);
  const stepsRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;

      const section = sectionRef.current;
      const sectionTop = section.getBoundingClientRect().top;
      const sectionHeight = section.offsetHeight;
      const windowHeight = window.innerHeight;
      
      // Calculate scroll progress through the section
      const scrollProgress = Math.max(0, Math.min(1, (windowHeight / 2 - sectionTop) / (sectionHeight - windowHeight / 2)));
      
      // Determine which step should be active based on scroll progress
      const stepIndex = Math.min(Math.floor(scrollProgress * stepsData.length), stepsData.length - 1);
      
      if (stepIndex !== activeStep && stepIndex >= 0) {
        setActiveStep(stepIndex);
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Initial check
    
    return () => window.removeEventListener("scroll", handleScroll);
  }, [activeStep]);

  return (
    <section ref={sectionRef} className="w-full bg-white py-20 lg:py-[140px] px-4 lg:px-20">
      <div className="max-w-7xl mx-auto flex flex-col gap-[60px] items-center">
        {/* Header Section */}
        <div className="flex flex-col gap-4 items-center text-center max-w-[684px]">
          {/* Badge */}
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-[#e3eaf1] bg-white">
            <div className="relative w-[18px] h-[18px]">
              <Image
                src="/images/faq.svg"
                alt="How it works icon"
                fill
                className="object-contain"
              />
            </div>
            <span className="text-sm font-semibold text-[#636977] tracking-[0.01em] uppercase font-space-grotesk leading-[120%]">
              HOW IT WORKS
            </span>
          </div>

          {/* Heading and Description */}
          <div className="flex flex-col gap-4 items-center w-full">
            <h2 className="text-[40px] lg:text-[48px] leading-[120%] tracking-[-0.02em] text-[#05011c] font-medium font-instrument-sans text-center">
              Your Step-by-Step Path to{" "}
              <span className="font-playfair italic text-transparent bg-gradient-to-r from-[#7B5BFF] via-[#C04BFF] to-[#FC679A] bg-clip-text">
                Smarter College Applications
              </span>
            </h2>
            <p className="text-[18px] leading-[1.6] text-[#636977] max-w-[622px] font-instrument-sans">
              With Orbit AI, students get personalized guidance from start to finish—making the entire college journey clearer, faster, and more successful.
            </p>
          </div>
        </div>

        {/* Content Section */}
        <div className="flex flex-col lg:flex-row gap-[60px] items-start w-full lg:min-h-[2400px]">
          {/* Left: Progress Line and Steps */}
          <div className="flex gap-6 lg:sticky lg:top-45 flex-1">
            {/* Progress Line with Animated Thumb */}
            <div className="hidden lg:block relative w-0 h-[600px]">
              {/* Background track with gradient fade */}
              <div className="absolute left-[-6px] w-[3px] h-full rounded-full overflow-hidden">
                <div 
                  className="absolute inset-0 rounded-full"
                  style={{
                    background: 'linear-gradient(180deg, #E3EAF1 0%, rgba(227, 234, 241, 0.2) 100%)'
                  }}
                />
              </div>
              
              {/* Animated gradient thumb - thicker */}
              <div 
                className="absolute left-[-8px] w-[8px] rounded-full transition-all duration-700 ease-out"
                style={{
                  height: '150px', // 600 / 4 = height for each step
                  top: `${activeStep * 150}px`,
                  background: 'linear-gradient(180deg, #EB6DF7 0%, rgba(235, 109, 247, 0.3) 100%)'
                }}
              />
            </div>

            {/* Steps Text Container - Only show active step */}
            <div className="flex-1 flex items-center rounded-[24px] relative h-[600px]">
              {stepsData.map((step, index) => (
                <div
                  key={step.id}
                  ref={(el) => { stepsRefs.current[index] = el; }}
                  className={`absolute inset-0 flex items-center transition-all duration-700 ease-in-out ${
                    activeStep === index 
                      ? 'opacity-100 translate-y-0 pointer-events-auto' 
                      : 'opacity-0 -translate-y-8 pointer-events-none'
                  }`}
                >
                  <div className="flex flex-col gap-8">
                    <div className="relative w-[72px] h-[72px]">
                      <Image
                        src={step.icon}
                        alt={`${step.title} icon`}
                        fill
                        className="object-contain"
                      />
                    </div>
                    <div className="flex flex-col gap-2 w-full">
                      <h3 className="text-2xl leading-[130%] tracking-[-0.01em] text-[#05011c] font-medium font-instrument-sans">
                        {step.title}
                      </h3>
                      <p className="text-base leading-[160%] text-[#636977] font-instrument-sans">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Widget Cards - Sticky */}
          <div className="relative flex-1 max-w-[640px] lg:sticky lg:top-36">
            <div className="bg-gradient-to-b from-[#f0f6ff] to-[#f0fffd] rounded-[40px] w-full h-[604px] relative overflow-hidden">
              
              {/* Step 1 Cards */}
              <div className={`absolute inset-0 transition-all duration-700 ${
                activeStep === 0 ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
              }`}>
                {/* Card 1: Select College */}
                <div className="absolute left-[80px] top-[68px] bg-white rounded-[24px] p-4 w-[480px] flex flex-col gap-6">
                <div className="flex flex-col gap-4 items-start">
                  <p className="text-base font-medium text-[#0e121b] text-center w-full font-instrument-sans capitalize leading-[115%]">
                    Select College
                  </p>
                  <div className="flex gap-4 items-center justify-center w-full">
                    <div className="flex gap-3 items-center">
                      <div className="relative w-[44px] h-[44px] rounded-full border border-[#f6f6f6] bg-white overflow-hidden">
                        <Image
                          src="/images/file_img/image 7.png"
                          alt="College logo"
                          fill
                          className="object-contain p-2.5"
                        />
                      </div>
                      <div className="relative w-[44px] h-[44px] rounded-full border border-[#f6f6f6] bg-white overflow-hidden">
                        <Image
                          src="/images/file_img/image 6.png"
                          alt="College logo"
                          fill
                          className="object-contain p-3"
                        />
                      </div>
                    </div>
                    <div className="relative w-12 h-12 rounded-full bg-white shadow-[0px_32px_64px_-12px_rgba(0,0,0,0.08),0px_2.15px_0.5px_-2px_rgba(0,0,0,0.25)] overflow-hidden">
                      <div className="absolute inset-0">
                        <Image
                          src="/images/file_img/Background.png"
                          alt="Selected college"
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="absolute inset-0">
                        <Image
                          src="/images/file_icon/Ellipse 7275.svg"
                          alt="Highlight effect"
                          fill
                          className="object-contain"
                        />
                      </div>
                    </div>
                    <div className="flex gap-3 items-center">
                      <div className="relative w-[44px] h-[44px] rounded-full border border-[#f6f6f6] bg-white overflow-hidden">
                        <Image
                          src="/images/file_img/Background-1.png"
                          alt="College logo"
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div className="relative w-[44px] h-[44px] rounded-full border border-[#f6f6f6] bg-white overflow-hidden">
                        <Image
                          src="/images/file_img/Background-2.png"
                          alt="College logo"
                          fill
                          className="object-cover"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="relative w-full h-px bg-[#e3eaf1]" />

                <div className="flex flex-col gap-3">
                  <p className="text-base font-medium text-[#0e121b] text-center w-full font-instrument-sans capitalize leading-[115%]">
                    Select AI Specific Actions
                  </p>
                  <div className="flex gap-4 w-full">
                    {/* Selected Card */}
                    <div className="flex-1 bg-white border border-[#e3eaf1] rounded-[14px] p-3 lg:p-4">
                      <div className="flex items-start justify-between w-full">
                        <div className="flex gap-1.5 items-start">
                          <div className="relative w-8 h-8 rounded-lg border border-[#e3eaf1] bg-white overflow-hidden">
                            <Image
                              src="/images/file_img/image 6.png"
                              alt="College"
                              fill
                              className="object-contain opacity-50 p-1"
                            />
                          </div>
                          <div className="flex flex-col gap-2.5">
                            <p className="text-xs font-medium text-[#636977] font-instrument-sans capitalize">
                              College
                            </p>
                            <div className="flex flex-col gap-1 w-[100px]">
                              <div className="h-1.5 bg-[#e3eaf1] opacity-60 rounded-full w-full" />
                              <div className="h-1.5 bg-[#e3eaf1] opacity-60 rounded-full w-20" />
                            </div>
                          </div>
                        </div>
                        <div className="px-1 py-1 rounded">
                          <p className="text-xs font-medium text-[#eb6df7] font-instrument-sans">
                            Selected
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Unselected Card */}
                    <div className="flex-1 bg-white border border-[#e3eaf1] rounded-[14px] p-3 lg:p-4">
                      <div className="flex items-start justify-between w-full">
                        <div className="flex gap-1.5 items-start">
                          <div className="relative w-8 h-8 rounded-lg border border-[#e3eaf1] bg-white overflow-hidden">
                            <Image
                              src="/images/file_img/Background-1.png"
                              alt="College"
                              fill
                              className="object-cover opacity-50"
                            />
                          </div>
                          <div className="flex flex-col gap-2.5">
                            <p className="text-xs font-medium text-[#4e5666] font-instrument-sans capitalize">
                              College
                            </p>
                            <div className="flex flex-col gap-1 w-[100px]">
                              <div className="h-1.5 bg-[#e3eaf1] opacity-40 rounded-full w-full" />
                              <div className="h-1.5 bg-[#e3eaf1] opacity-40 rounded-full w-20" />
                            </div>
                          </div>
                        </div>
                        <div className="px-1 py-1 rounded relative">
                          <Image
                            src="/images/file_icon/Ellipse 5.svg"
                            alt="Glow effect"
                            width={257}
                            height={46}
                            className="absolute -bottom-12 left-1/2 -translate-x-1/2 opacity-80"
                          />
                          <p className="text-xs font-normal text-[#636977] tracking-[-0.24px] font-instrument-sans">
                            Select
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Card 2: Congratulations */}
              <div className="absolute left-[80px] top-[366px] bg-white border-[1.5px] border-[#6459e7] rounded-[24px] p-4 lg:px-4 lg:py-7 w-[480px]">
                <div className="flex flex-col gap-4 items-center w-full">
                  <div className="relative flex items-center justify-center">
                    <div className="relative w-full h-0">
                      <div className="absolute left-[53.6px] top-6 w-[200px] h-px bg-[#e3eaf1]" />
                    </div>
                    <div className="bg-[#632ee5] border border-[rgba(255,255,255,0.12)] rounded-xl p-2 w-11 h-11 flex items-center justify-center relative z-10">
                      <div className="relative w-full h-full">
                        <Image
                          src="/images/file_img/image 3.png"
                          alt="Orbit logo"
                          fill
                          className="object-contain"
                        />
                        <Image
                          src="/images/file_icon/Vector.svg"
                          alt="Sparkle"
                          width={5}
                          height={5}
                          className="absolute left-[10.39px] top-[13.75px]"
                        />
                      </div>
                    </div>
                    <Image
                      src="/images/file_icon/fi_6784655.svg"
                      alt="Check icon"
                      width={26}
                      height={26}
                      className="relative ml-[98px] -mt-[13px]"
                    />
                    <div className="bg-[#2e83e5] border border-[rgba(255,255,255,0.12)] rounded-xl p-2 w-11 h-11 flex items-center justify-center relative ml-auto">
                      <Image
                        src="/images/file_img/image 6.png"
                        alt="College logo"
                        width={20}
                        height={24}
                        className="object-cover"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-3 items-center justify-center w-full">
                    <p className="text-base font-medium text-[#0e121b] text-center font-instrument-sans capitalize leading-[115%]">
                      Congrats! 🎉 Your AI Counselor is ready!
                    </p>
                    <div className="flex flex-col gap-2 items-center w-[292px]">
                      <div className="h-2 bg-[#e3eaf1] opacity-60 rounded-full w-full" />
                      <div className="h-2 bg-[#e3eaf1] opacity-60 rounded-full w-[220px]" />
                    </div>
                  </div>
                </div>
              </div>
              </div>

              {/* Step 2 Cards - Scholarships */}
              <div className={`absolute inset-0 transition-all duration-700 ${
                activeStep === 1 ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
              }`}>
                <div className="absolute left-[80px] top-[120px] bg-white rounded-[24px] p-6 w-[480px] flex flex-col gap-6">
                  <div className="flex items-center justify-between">
                    <p className="text-lg font-medium text-[#0e121b] font-instrument-sans">Scholarship Matcher</p>
                    <div className="bg-[#EB6DF7] text-white px-3 py-1 rounded-full text-sm font-medium">$45,000</div>
                  </div>
                  <div className="flex flex-col gap-3">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="flex items-center gap-3 p-3 bg-[#f6f6f6] rounded-xl">
                        <div className="w-10 h-10 bg-[#EB6DF7] rounded-full flex items-center justify-center text-white font-bold">$</div>
                        <div className="flex-1">
                          <div className="h-3 bg-[#e3eaf1] rounded-full w-32 mb-2" />
                          <div className="h-2 bg-[#e3eaf1] rounded-full w-24" />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Step 3 Cards - Essay Editor */}
              <div className={`absolute inset-0 transition-all duration-700 ${
                activeStep === 2 ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
              }`}>
                <div className="absolute left-[80px] top-[100px] bg-white rounded-[24px] p-6 w-[480px] flex flex-col gap-6">
                  <div className="flex items-center justify-between">
                    <p className="text-lg font-medium text-[#0e121b] font-instrument-sans">AI Essay Editor</p>
                    <div className="w-6 h-6 bg-[#EB6DF7] rounded-full" />
                  </div>
                  <div className="space-y-3">
                    <div className="h-3 bg-[#e3eaf1] rounded-full w-full" />
                    <div className="h-3 bg-[#e3eaf1] rounded-full w-full" />
                    <div className="h-3 bg-[#EB6DF7] rounded-full w-3/4" />
                    <div className="h-3 bg-[#e3eaf1] rounded-full w-full" />
                  </div>
                  <div className="bg-[#f0f6ff] p-4 rounded-xl">
                    <p className="text-sm text-[#636977] font-instrument-sans italic">💡 Suggestion: Consider strengthening your opening...</p>
                  </div>
                </div>
              </div>

              {/* Step 4 Cards - Application Planner */}
              <div className={`absolute inset-0 transition-all duration-700 ${
                activeStep === 3 ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
              }`}>
                <div className="absolute left-[80px] top-[100px] bg-white rounded-[24px] p-6 w-[480px] flex flex-col gap-6">
                  <p className="text-lg font-medium text-[#0e121b] font-instrument-sans">Application Planner</p>
                  <div className="flex flex-col gap-3">
                    {[
                      { name: 'Stanford', deadline: 'Jan 5', status: 'completed' },
                      { name: 'MIT', deadline: 'Jan 10', status: 'in-progress' },
                      { name: 'Harvard', deadline: 'Jan 15', status: 'pending' },
                    ].map((app, i) => (
                      <div key={i} className="flex items-center justify-between p-3 border border-[#e3eaf1] rounded-xl">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-[#f6f6f6] rounded-lg" />
                          <div>
                            <p className="font-medium text-[#0e121b] font-instrument-sans">{app.name}</p>
                            <p className="text-xs text-[#636977]">Due: {app.deadline}</p>
                          </div>
                        </div>
                        <div className={`w-3 h-3 rounded-full ${
                          app.status === 'completed' ? 'bg-green-500' : 
                          app.status === 'in-progress' ? 'bg-[#EB6DF7]' : 'bg-gray-300'
                        }`} />
                      </div>
                    ))}
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StepsSection;
