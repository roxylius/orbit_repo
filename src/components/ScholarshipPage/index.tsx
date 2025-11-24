"use client";

import React, { useMemo, useState, useEffect, useLayoutEffect } from "react";
import Image from "next/image";
import Lottie from "lottie-react";
import lottieIcon from "../../../public/animations/lottieIcon.json";
import AdmissionChances from "../Home/admission-chances";
import StudentFAQSection from "../ScholarshipPage/StudentFaqSection";
import { scholarshipData as fallbackData, ScholarshipData } from "@/data/scholarshipData";
import { useScholarshipData, useActiveTab, useExpandable } from "@/hooks/useScholarship";
import EligibilitySection from "./EligibilitySection";
import AboutProgramCard from "./AboutProgram";
import OverviewCards from "./overviewCards";
import Timeline from "./Timeline";
import SponsorCard from "./SponsorCard";
import ContactCard from "./contactCard";

const ScholarshipPage: React.FC = () => {
  const [apiData, setApiData] = useState<ScholarshipData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Fetch scholarship data from API
  useLayoutEffect(() => {
    const fetchScholarshipData = async () => {
      try {
        const params = new URLSearchParams(window.location.search);
        const id = params.get('id') || '152125'; // Default to 152125 if no id param
        
        const response = await fetch(`https://scholarship-matcher-695909452225.us-east1.run.app/api/scholarship?id=${id}`);
        const result = await response.json();
        
        if (result.status === 'success' && result.data) {
          console.log("Success");

          // Merge API data with FAQ data from fallbackData
          setApiData({
            ...result.data,
            faqs: fallbackData.faqs // Use hardcoded FAQs from scholarshipData
          });
        }
      } catch (error) {
        console.error('Error fetching scholarship data:', error);
        setApiData(fallbackData);
      } finally {
        setIsLoading(false);
      }
    };

    fetchScholarshipData();
  }, []);

  const initialData = apiData || fallbackData;

  // Use custom hooks
  const {
    data,
    formattedAmount,
    summary,
    demographicPreferences,
    programDetails,
    demographicTags,
    eligibilityRequirements
  } = useScholarshipData(initialData);
  
  const { isExpanded: isAboutExpanded, toggle: toggleAbout } = useExpandable(false);
  const [activeSection, setActiveSection] = useState("overview");

  const sidebarItems = useMemo(() => [
    { label: "Overview", id: "overview" },
    { label: "About Program", id: "about-program" },
    { label: "Eligibility & Requirements", id: "eligibility" },
    // { label: "Application Process", id: "application-process" },
    { label: "Timeline", id: "timeline" },
    { label: "Sponsor Info", id: "sponsor-info" },
    { label: "Contact", id: "contact" },
    // { label: "Similar Programs", id: "similar-programs" },
    { label: "FAQs", id: "faqs" },
  ], []);

  useLayoutEffect(() => {
    const handleScroll = () => {
      const sections = sidebarItems.map(item => item.id);
      // Find the section that is currently in view
      // We look for the first section that is within the viewport or close to the top
      let currentSection = sections[0];
      
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          // If the top of the section is within the top third of the viewport
          if (rect.top <= 300 && rect.bottom >= 100) {
            currentSection = section;
          }
        }
      }
      setActiveSection(currentSection);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [sidebarItems]);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      // Offset for sticky header
      const y = element.getBoundingClientRect().top + window.pageYOffset - 100;
      window.scrollTo({ top: y, behavior: 'smooth' });
      setActiveSection(id);
    }
  };

  return (
    <div className="min-h-screen bg-white font-space-grotesk text-base leading-[150%]">
      {/* Navbar */}
      <div className="bg-white border-b border-[#E1E4EA]">
        <div className="max-w-[90rem] mx-auto px-4 sm:px-6 py-4">
          <nav className="flex justify-between items-center">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <Lottie
                className="w-[2.5rem]"
                animationData={lottieIcon}
                loop={true}
              />
              <div className="text-[#100E0E] font-playfair text-xl font-medium">
                Find my Orbit
              </div>
            </div>

            {/* Search Bar */}
            <div className="hidden md:flex items-center gap-4 flex-1 max-w-2xl mx-8">
              <div className="flex-1 flex items-center gap-2 px-4 py-2 border border-[#E1E4EA] rounded-lg">
                <svg width="1rem" height="1rem" viewBox="0 0 16 16" fill="none">
                  <circle cx="7" cy="7" r="5" stroke="#676E80" strokeWidth="1.5" />
                  <path d="M11 11l3 3" stroke="#676E80" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
                <input
                  type="text"
                  placeholder="Find scholarships and fellowships..."
                  className="flex-1 text-sm outline-none"
                />
              </div>
              <div className="flex items-center gap-2 px-4 py-2 border border-[#E1E4EA] rounded-lg">
                <span className="text-sm text-[#676E80]">All Locations</span>
                <svg width="1rem" height="1rem" viewBox="0 0 16 16" fill="#676E80">
                  <path d="M8 0C5.2 0 3 2.2 3 5c0 3.9 5 11 5 11s5-7.1 5-11c0-2.8-2.2-5-5-5zm0 7.5c-1.4 0-2.5-1.1-2.5-2.5S6.6 2.5 8 2.5s2.5 1.1 2.5 2.5S9.4 7.5 8 7.5z" />
                </svg>
              </div>
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-3">
              <button className="text-sm text-[#676E80] hover:text-[#100E0E]">Log In</button>
              <button className="px-4 py-2 bg-[#100E0E] text-white rounded-lg text-sm font-medium hover:bg-[#2A2A2A]">
                Sign Up
              </button>
            </div>
          </nav>
        </div>

        {/* Secondary Nav */}
        <div className="border-t border-[#E1E4EA]">
          <div className="max-w-[90rem] mx-auto px-4 sm:px-6">
            <div className="flex items-center gap-6 py-3 text-sm overflow-x-auto">
              <button className="text-[#676E80] hover:text-[#100E0E] whitespace-nowrap">Scholarship Search</button>
              <button className="text-[#676E80] hover:text-[#100E0E] whitespace-nowrap">Fellowship Programs</button>
              <button className="text-[#676E80] hover:text-[#100E0E] whitespace-nowrap">Research Opportunities</button>
              <button className="text-[#676E80] hover:text-[#100E0E] whitespace-nowrap">Grants & Awards</button>
              <button className="text-[#676E80] hover:text-[#100E0E] whitespace-nowrap">Financial Aid</button>
              <button className="text-[#676E80] hover:text-[#100E0E] whitespace-nowrap">Application Tips</button>
              <button className="px-4 py-1.5 bg-[#6366F1] text-white rounded-lg font-medium whitespace-nowrap">Submit Review</button>
            </div>
          </div>
        </div>
      </div>

      {/* Header Image */}
      <div className="max-w-[90rem] mx-auto px-4 sm:px-6 mt-6 flex justify-center">
        <div className="relative w-[95%] h-150 rounded-2xl overflow-hidden">
          <Image
            src="/images/college.png"
            alt="Fellowship Program"
            fill
            className="object-cover"
          />
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-[90rem] mx-auto px-4 sm:px-6 mt-6 relative">
        {/* Scholarship Header Card */}
        <div className="p-6 mb-6">
          <div className="flex justify-between items-start">
            <div>
              {/* Sponsor Badge */}
              <div className="flex items-center gap-2 mb-3">
                <span className="px-3 py-1 bg-purple-100 text-purple-700 text-xs font-medium rounded-full">
                  {data.sponsor.name}
                </span>
                <span className="text-xs text-gray-500">{data.sponsor.year_last_surveyed}</span>
              </div>
              
              <h1 className="text-[2rem] font-instrument-sans font-bold text-[#100E0E] mb-2">
                {data.name}
              </h1>
              
              <div className="flex items-center gap-4 pt-1 text-sm font-space-grotesk text-[#676E80]">
                <div className="flex items-center gap-1">
                  <span className="font-semibold text-[#100E0E]">{formattedAmount}</span>
                </div>
                <span>•</span>
                <span>{data.award_type.join(", ")}</span>
                <span>•</span>
                <div className="flex items-center gap-1">
                  <img src="/images/location.svg" alt="Location Icon" width={16} height={16} />
                  <span>{programDetails.location} ({programDetails.format})</span>
                </div>
              </div>
              
              <div className="flex items-center gap-2 mt-3">
                <span className="px-3 py-1 bg-gray-100 text-gray-700 text-xs rounded-full">
                  {data.academic_level_flags.join(" · ")}
                </span>
                {demographicTags.map((tag) => (
                  <span 
                    key={tag.label}
                    className={`px-3 py-1 text-xs rounded-full ${
                      tag.color === 'blue' ? 'bg-blue-50 text-blue-700' :
                      tag.color === 'green' ? 'bg-green-50 text-green-700' :
                      tag.color === 'purple' ? 'bg-purple-50 text-purple-700' :
                      'bg-yellow-50 text-yellow-700'
                    }`}
                  >
                    {tag.label}
                  </span>
                ))}
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <a
                href={data.contact.application_online_url}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2 bg-[#100E0E] text-white rounded-md text-sm font-medium hover:bg-[#2A2A2A] transition-colors text-center"
              >
                Apply Now
              </a>
              <button className="flex items-center justify-center gap-1 px-5 py-2 border border-[#E1E4EA] rounded-md text-sm font-medium text-[#676E80] hover:bg-gray-50 transition-colors">
                <svg
                  width="1rem"
                  height="1rem"
                  viewBox="0 0 16 16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path d="M8 2v12M2 8h12" />
                </svg>
                Save
              </button>
            </div>
          </div>

          {/* Visual Separator */}
          <div className="mt-6 border-b border-[#E1E4EA]"></div>
        </div>

        {/* Mobile Sidebar Toggle Button */}
        <button
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="lg:hidden fixed bottom-6 right-6 z-50 p-4 bg-[#6366F1] text-white rounded-full shadow-lg hover:bg-[#5558E3] transition-colors"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {isSidebarOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>

        {/* Sidebar Overlay */}
        {isSidebarOpen && (
          <div
            className="lg:hidden fixed inset-0 bg-black/50 z-40"
            onClick={() => setIsSidebarOpen(false)}
          />
        )}

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar */}
          <div className={`lg:col-span-1 fixed lg:relative inset-y-0 left-0 z-40 lg:z-auto transform transition-transform duration-300 ease-in-out ${
            isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
          } w-64 lg:w-auto bg-white lg:bg-transparent`}>
            <div className="p-4 sticky top-24 h-full lg:h-auto overflow-y-auto">
              <nav className="space-y-1">
                {sidebarItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      scrollToSection(item.id);
                      setIsSidebarOpen(false);
                    }}
                    className={`w-full text-left px-3 py-2 text-sm transition-all rounded-md ${
                      activeSection === item.id
                        ? "bg-gradient-to-r from-blue-50 to-purple-50 text-[#100E0E] font-medium border-l-2 border-[#6366F1]"
                        : "text-[#676E80] hover:text-[#100E0E] hover:bg-gray-50"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3 space-y-6">
            {/* Scholarship Mini Cards */}
            {/* <ScholarshipMiniCards /> */}


            {/* Overview - Quick Facts Grid */}
            <div id="overview" className="scroll-mt-24">
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {/* Award Amount Card */}
                <div className="bg-white rounded-2xl p-4 shadow-sm">
                  <div className="flex items-start gap-4">
                    <div className="flex w-12 h-12 items-center justify-center rounded-xl bg-[#10B981] flex-shrink-0">
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                      </svg>
                    </div>
                    <div className="flex flex-col justify-center gap-0.5">
                      <span className="text-[#404040] font-instrument-sans text-sm md:text-base font-semibold leading-7">
                        {formattedAmount}
                      </span>
                      <span className="text-[#404040] font-space-grotesk text-xs md:text-sm leading-[160%]">
                        Award Amount
                      </span>
                    </div>
                  </div>
                </div>

                {/* Academic Majors Card */}
                <div className="bg-white rounded-2xl p-4 shadow-sm">
                  <div className="flex items-start gap-4">
                    <div className="flex w-12 h-12 items-center justify-center rounded-xl bg-[#6366F1] flex-shrink-0">
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l9-5-9-5-9 5 9 5z"/>
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"/>
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222"/>
                      </svg>
                    </div>
                    <div className="flex flex-col justify-center gap-0.5">
                      <span className="text-[#404040] font-instrument-sans text-sm md:text-base font-semibold leading-7">
                        {data.academic_level_flags.join(" · ")}
                      </span>
                      <span className="text-[#404040] font-space-grotesk text-xs md:text-sm leading-[160%]">
                        Eligible Academic Levels
                      </span>
                    </div>
                  </div>
                </div>

                {/* Award Type Card */}
                <div className="bg-white rounded-2xl p-4 shadow-sm">
                  <div className="flex items-start gap-4">
                    <div className="flex w-12 h-12 items-center justify-center rounded-xl bg-[#EC4899] flex-shrink-0">
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"/>
                      </svg>
                    </div>
                    <div className="flex flex-col justify-center gap-0.5">
                      <span className="text-[#404040] font-instrument-sans text-sm md:text-base font-semibold leading-7">
                        {data.award_type.join(" · ")}
                      </span>
                      <span className="text-[#404040] font-space-grotesk text-xs md:text-sm leading-[160%]">
                        Award Type
                      </span>
                    </div>
                  </div>
                </div>

                {/* Application Requirements Card */}
                <div className="bg-white rounded-2xl p-4 shadow-sm">
                  <div className="flex items-start gap-4">
                    <div className="flex w-12 h-12 items-center justify-center rounded-xl bg-[#EF4444] flex-shrink-0">
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/>
                      </svg>
                    </div>
                    <div className="flex flex-col justify-center gap-0.5">
                      <span className="text-[#404040] font-instrument-sans text-sm md:text-base font-semibold leading-7">
                        {data.application_requirements.length} Required
                      </span>
                      <span className="text-[#404040] font-space-grotesk text-xs md:text-sm leading-[160%]">
                        Application Requirements
                      </span>
                    </div>
                  </div>
                </div>

                {/* Location Card */}
                <div className="bg-white rounded-2xl p-4 shadow-sm">
                  <div className="flex items-start gap-4">
                    <div className="flex w-12 h-12 items-center justify-center rounded-xl bg-[#8B5CF6] flex-shrink-0">
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
                      </svg>
                    </div>
                    <div className="flex flex-col justify-center gap-0.5">
                      <span className="text-[#404040] font-instrument-sans text-sm md:text-base font-semibold leading-7">
                        {programDetails.location}
                      </span>
                      <span className="text-[#404040] font-space-grotesk text-xs md:text-sm leading-[160%]">
                        Program Location ({programDetails.format})
                      </span>
                    </div>
                  </div>
                </div>

                {/* Website Card */}
                <div className="bg-white rounded-2xl p-4 shadow-sm">
                  <div className="flex items-start gap-4">
                    <div className="flex w-12 h-12 items-center justify-center rounded-xl bg-[#06B6D4] flex-shrink-0">
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"/>
                      </svg>
                    </div>
                    <div className="flex flex-col justify-center gap-0.5">
                      <a 
                        href={data.contact.program_url} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-[#404040] font-instrument-sans text-sm md:text-base font-semibold leading-7 hover:opacity-80 break-words"
                      >
                        {data.contact.program_url.includes('americanbarfoundation.org/program/abf-summer-undergraduate-research-fellowship-program') 
                          ? 'ABF Summer Research Fellowship'
                          : data.contact.program_url.replace(/^https?:\/\/(www\.)?/, "")}
                      </a>
                      <span className="text-[#404040] font-space-grotesk text-xs md:text-sm leading-[160%]">
                        Program Website
                      </span>
                    </div>
                  </div>
                </div>

                {/* Eligible Institutions Card */}
                <div className="bg-white rounded-2xl p-4 shadow-sm">
                  <div className="flex items-start gap-4">
                    <div className="flex w-12 h-12 items-center justify-center rounded-xl bg-[#F59E0B] flex-shrink-0">
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/>
                      </svg>
                    </div>
                    <div className="flex flex-col justify-center gap-0.5">
                      <span className="text-[#404040] font-instrument-sans text-sm md:text-base font-semibold leading-7">
                        U.S. Colleges & Universities
                      </span>
                      <span className="text-[#404040] font-space-grotesk text-xs md:text-sm leading-[160%]">
                        {data.institution_level_flags.join(" · ")} Students
                      </span>
                    </div>
                </div>
              </div>
            </div>
            </div>

            <OverviewCards data={{
              formattedAmount,
              academicLevels: data.academic_level_flags,
              awardType: data.award_type,
              requirementsCount: data.application_requirements.length,
              location: programDetails.location,
              format: programDetails.format,
              programUrl: data.contact.program_url,
              institutionLevels: data.institution_level_flags
            }} />


            <AboutProgramCard descriptionText={data.description_text} />


            <EligibilitySection />

            {/* Application Process */}
            {/* <div id="application-process" className="bg-white rounded-[36px] p-12 shadow-sm scroll-mt-24">
              <h2 className="font-instrument-sans text-3xl  font-medium leading-[120%] tracking-[-0.96px] text-[#100E0E] mb-6">Application Process</h2>
              <div className="space-y-6">
                <p className="font-space-grotesk text-base leading-[150%] text-[#676E80]">To apply for the {data.name}, follow these steps:</p>
                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="flex w-12 h-12 items-center justify-center rounded-xl bg-gradient-to-r from-[#6459E7] to-[#F44DE1] flex-shrink-0">
                      <span className="text-white font-instrument-sans text-xl font-bold">1</span>
                    </div>
                    <div className="flex flex-col justify-center gap-0.5">
                      <span className="text-[#404040] font-instrument-sans text-2xl font-semibold leading-8">
                        Review Eligibility
                      </span>
                      <span className="text-[#404040] font-space-grotesk text-base leading-[160%]">
                        Carefully review all eligibility criteria to ensure you qualify
                      </span>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="flex w-12 h-12 items-center justify-center rounded-xl bg-gradient-to-r from-[#6459E7] to-[#F44DE1] flex-shrink-0">
                      <span className="text-white font-instrument-sans text-xl font-bold">2</span>
                    </div>
                    <div className="flex flex-col justify-center gap-0.5">
                      <span className="text-[#404040] font-instrument-sans text-2xl font-semibold leading-8">
                        Prepare Materials
                      </span>
                      <span className="text-[#404040] font-space-grotesk text-base leading-[160%]">
                        Gather all required documents including transcripts and essays
                      </span>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="flex w-12 h-12 items-center justify-center rounded-xl bg-gradient-to-r from-[#6459E7] to-[#F44DE1] flex-shrink-0">
                      <span className="text-white font-instrument-sans text-xl font-bold">3</span>
                    </div>
                    <div className="flex flex-col justify-center gap-0.5">
                      <span className="text-[#404040] font-instrument-sans text-2xl font-semibold leading-8">
                        Submit Application
                      </span>
                      <span className="text-[#404040] font-space-grotesk text-base leading-[160%]">
                        Complete and submit your application online before the deadline
                      </span>
                    </div>
                  </div>
                </div>
                <a href={data.contact.application_online_url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 mt-4 font-space-grotesk text-base font-medium bg-gradient-to-r from-[#6459E7] via-[#F44DE1] to-[#F16D6F] bg-clip-text text-transparent hover:opacity-80">
                  Start Application →
                </a>
              </div>
            </div> */}

            {/* Timeline */}
            <Timeline/>

            {/* Sponsor Info */}
            <SponsorCard/> 

            {/* Contact */}
            <ContactCard/>

            {/* Similar Programs */}
            {/* <div id="similar-programs" className="bg-white rounded-[36px] p-12 shadow-sm scroll-mt-24">
              <h2 className="font-instrument-sans text-xl md:text-2xl font-bold leading-[38px] text-[#100E0E] mb-6">Similar Programs</h2>
              <p className="text-[#676E80] font-space-grotesk text-xs md:text-sm leading-[150%]">No similar programs found at this time.</p>
            </div> */}

            {/* Will You Qualify?
            <div id="will-you-qualify" className="scroll-mt-24">
              <AdmissionChances />
            </div> */}

            {/* FAQs */}
            {!isLoading && <StudentFAQSection faqs={data.faqs} />}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScholarshipPage;
