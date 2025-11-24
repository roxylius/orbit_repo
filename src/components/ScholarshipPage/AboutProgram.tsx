"use client";

import React, { useState } from "react";
import { Lightbulb, ChevronDown, ChevronUp } from "lucide-react";
import { cn } from "../../lib/utils";

interface AboutProgramCardProps {
  descriptionText?: string;
}

export default function AboutProgramCard({ descriptionText }: AboutProgramCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  
  const defaultDescription = "This program is designed to empower the next generation of leaders by removing financial barriers to education. We are looking for ambitious, community-minded students who are ready to make a difference. Whether you are pursuing STEM, Arts, or Humanities, your unique story matters to us.";

  return (
    <div id="about-program" className="bg-white/80 backdrop-blur-2xl rounded-[40px] p-8 mt-25 md:p-12 shadow-[0px_40px_100px_-12px_rgba(0,0,0,0.1)] border border-white/60 relative overflow-hidden scroll-mt-24">
      {/* Decorative Background Elements for About Card */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-blue-50/80 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none" />
      
      <div className="relative z-10">
         <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-100 shadow-sm mb-6">
          <Lightbulb className="w-4 h-4 text-blue-500" />
          <span className="text-xs font-semibold tracking-wide uppercase text-blue-600">Program Overview</span>
        </div>

        <h2 className="text-3xl md:text-4xl lg:text-5xl font-medium font-instrument-sans text-[#100E0E] mb-6 leading-[120%] tracking-tight">
          About This <span className="font-playfair italic text-transparent bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text">Program</span>
        </h2>
        
        <div className="flex flex-col gap-4 items-start">
          <div className="relative">
            <p className={cn(
              "font-instrument-sans text-base md:text-lg leading-[160%] text-[#676E80] whitespace-pre-line font-light transition-all duration-300",
              !isExpanded && "line-clamp-3 md:line-clamp-4"
            )}>
              {descriptionText || defaultDescription}
            </p>
            {/* Optional fade effect when collapsed */}
            {!isExpanded && (
              <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-white/10 to-transparent pointer-events-none md:hidden" />
            )}
          </div>
          
          <button 
            onClick={() => setIsExpanded(!isExpanded)}
            className="flex items-center gap-2 text-sm font-bold text-blue-600 hover:text-blue-700 uppercase tracking-wider group/btn transition-colors mt-2"
          >
            {isExpanded ? "Show Less" : "Read Full Overview"}
            {isExpanded ? (
              <ChevronUp className="w-4 h-4 transition-transform group-hover/btn:-translate-y-0.5" />
            ) : (
              <ChevronDown className="w-4 h-4 transition-transform group-hover/btn:translate-y-0.5" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
}