"use client";

import React from "react";
import { 
  DollarSign, 
  GraduationCap, 
  Medal, 
  ListChecks, 
  MapPin, 
  Globe, 
  School, 
  LucideIcon,
  ArrowUpRight
} from "lucide-react";
// import { ProgramOverviewData } from "../types";
import { cn } from "../../lib/utils";

interface OverviewCardsProps {
  data: ProgramOverviewData;
}


interface ProgramOverviewData {
  formattedAmount?: string;
  academicLevels?: string[];
  awardType?: string[];
  requirementsCount?: number;
  location?: string;
  format?: string;
  programUrl?: string;
  institutionLevels?: string[];
}

// Reusable sub-component with responsive padding and typography
const InfoCard = ({ 
  icon: Icon, 
  label, 
  children, 
  colorClass = "bg-slate-100 text-slate-600",
  className 
}: { 
  icon: LucideIcon; 
  label: string; 
  children: React.ReactNode; 
  colorClass?: string;
  className?: string;
}) => (
  <div className={cn(
    "group flex flex-col justify-between p-4 md:p-6 bg-white rounded-2xl border border-slate-200/60 shadow-[0_2px_10px_-4px_rgba(0,0,0,0.05)] hover:shadow-[0_8px_20px_-6px_rgba(0,0,0,0.1)] hover:border-slate-300 transition-all duration-300 h-full font-sans",
    className
  )}>
    <div className="w-full flex items-center justify-between mb-4 md:mb-5">
      <span className="text-[10px] md:text-xs font-bold uppercase tracking-[0.15em] text-slate-400 select-none">
        {label}
      </span>
      <div className={cn(
        "p-2 md:p-2.5 rounded-xl transition-transform group-hover:scale-110 duration-300",
        colorClass
      )}>
        <Icon size={16} className="md:w-5 md:h-5" strokeWidth={2.5} />
      </div>
    </div>
    <div className="w-full">
      {children}
    </div>
  </div>
);

const Badge = ({ children }: { children: React.ReactNode }) => (
  <span className="inline-flex items-center px-3 py-1.5 md:px-4 md:py-2 rounded-lg bg-slate-50 text-slate-700 text-sm md:text-base font-medium border border-slate-200 mr-2 mb-2 last:mr-0 transition-colors hover:bg-slate-100 hover:text-slate-900 hover:border-slate-300">
    {children}
  </span>
);

export default function OverviewCards({ data }: OverviewCardsProps) {
  const hasItems = (arr?: string[]) => arr && arr.length > 0;

  return (
    <div className="w-full bg-white/80 backdrop-blur-2xl rounded-[40px] p-8 md:p-12 shadow-[0px_40px_100px_-12px_rgba(0,0,0,0.1)] border border-white/60 scroll-mt-24">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
        
        {/* Award Amount - Large & Bold */}
        {data.formattedAmount && (
          <InfoCard 
            icon={DollarSign} 
            label="Award Value" 
            colorClass="bg-emerald-50 text-emerald-600"
          >
            <div className="flex flex-col">
              <div className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight leading-none">
                {data.formattedAmount}
              </div>
              <div className="text-[11px] md:text-xs text-emerald-600/90 font-semibold mt-2 uppercase tracking-wider">
                Per Academic Year
              </div>
            </div>
          </InfoCard>
        )}

        {/* Academic Levels */}
        {hasItems(data.academicLevels) && (
          <InfoCard 
            icon={GraduationCap} 
            label="Academic Level" 
            colorClass="bg-indigo-50 text-indigo-600"
          >
            <div className="flex flex-wrap -mb-2">
              {data.academicLevels!.map((level, idx) => (
                <Badge key={idx}>{level}</Badge>
              ))}
            </div>
          </InfoCard>
        )}

        {/* Award Type */}
        {hasItems(data.awardType) && (
          <InfoCard 
            icon={Medal} 
            label="Award Type" 
            colorClass="bg-pink-50 text-pink-600"
          >
            <div className="text-lg md:text-xl font-semibold text-slate-900 leading-snug">
              {data.awardType!.join(", ")}
            </div>
          </InfoCard>
        )}

        {/* Requirements Count */}
        {data.requirementsCount !== undefined && (
          <InfoCard 
            icon={ListChecks} 
            label="Requirements" 
            colorClass="bg-orange-50 text-orange-600"
          >
            <div className="flex items-baseline gap-2">
              <span className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">
                {data.requirementsCount}
              </span>
              <span className="text-sm md:text-base text-slate-500 font-medium">
                Documents Required
              </span>
            </div>
          </InfoCard>
        )}

        {/* Location */}
        {data.location && (
          <InfoCard 
            icon={MapPin} 
            label="Location" 
            colorClass="bg-purple-50 text-purple-600"
          >
            <div className="flex flex-col items-start gap-2">
              <span className="text-lg md:text-xl font-semibold text-slate-900 leading-tight">
                {data.location}
              </span>
              {data.format && (
                 <span className="inline-flex text-[10px] md:text-[11px] font-bold text-purple-700 bg-purple-50 px-2.5 py-1 rounded-full border border-purple-100 uppercase tracking-wide">
                   {data.format}
                 </span>
              )}
            </div>
          </InfoCard>
        )}

        {/* Website */}
        {data.programUrl && (
          <InfoCard 
            icon={Globe} 
            label="Official Link" 
            colorClass="bg-sky-50 text-sky-600"
          >
            <div className="flex flex-col gap-1">
              <a 
                href={data.programUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="group/link flex items-center gap-1 text-base md:text-lg font-bold text-sky-600 hover:text-sky-700 transition-colors"
              >
                Visit Website
                <ArrowUpRight className="w-4 h-4 md:w-5 md:h-5 transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
              </a>
              <div className="text-[11px] md:text-xs text-slate-400 truncate font-medium">
                {new URL(data.programUrl).hostname.replace('www.', '')}
              </div>
            </div>
          </InfoCard>
        )}

        {/* Institutions - Full Width on larger screens */}
        {hasItems(data.institutionLevels) && (
          <div className="sm:col-span-2 lg:col-span-3">
             <InfoCard 
              icon={School} 
              label="Eligible Institutions" 
              colorClass="bg-amber-50 text-amber-600"
            >
               <div className="flex flex-wrap gap-3">
                {data.institutionLevels!.map((level, idx) => (
                  <div key={idx} className="flex items-center gap-2.5 text-sm md:text-base font-medium text-slate-700 bg-slate-50 px-4 py-2 md:px-5 md:py-2.5 rounded-xl border border-slate-200 hover:bg-slate-100 transition-colors cursor-default hover:border-slate-300">
                    <div className="w-2 h-2 rounded-full bg-amber-400 shrink-0" />
                    {level}
                  </div>
                ))}
               </div>
            </InfoCard>
          </div>
        )}
        
      </div>
    </div>
  );
}