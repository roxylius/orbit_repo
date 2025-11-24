"use client";

import React from "react";
import { 
  GraduationCap, 
  FileText, 
  CheckCircle2, 
  Globe2, 
  DollarSign, 
  BookOpen,
  Sparkles,
  Check,
  AlertCircle,
  Info,
  LucideIcon
} from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

// --- Utils ---
function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// --- Types ---
type RequirementStatus = 'success' | 'required' | 'info' | 'warning';

interface RequirementData {
  id: string;
  label: string;
  value: string;
  icon: LucideIcon;
  status?: RequirementStatus;
  details?: string;
}

// --- RequirementCard Component ---
interface RequirementCardProps {
  data: RequirementData;
}

const STATUS_CONFIG: Record<RequirementStatus, {
  bg: string;
  border: string;
  iconBg: string;
  iconColor: string;
  textColor: string;
  indicatorIcon: React.ElementType;
}> = {
  success: {
    bg: "bg-emerald-50/50 hover:bg-emerald-50",
    border: "border-emerald-100 hover:border-emerald-200",
    iconBg: "bg-emerald-500",
    iconColor: "text-white",
    textColor: "text-emerald-900",
    indicatorIcon: Check
  },
  required: {
    bg: "bg-pink-50/50 hover:bg-pink-50",
    border: "border-pink-100 hover:border-pink-200",
    iconBg: "bg-pink-500",
    iconColor: "text-white",
    textColor: "text-pink-900",
    indicatorIcon: AlertCircle
  },
  info: {
    bg: "bg-purple-50/50 hover:bg-purple-50",
    border: "border-purple-100 hover:border-purple-200",
    iconBg: "bg-purple-600",
    iconColor: "text-white",
    textColor: "text-purple-900",
    indicatorIcon: Info
  },
  warning: {
    bg: "bg-amber-50/50 hover:bg-amber-50",
    border: "border-amber-100 hover:border-amber-200",
    iconBg: "bg-amber-500",
    iconColor: "text-white",
    textColor: "text-amber-900",
    indicatorIcon: AlertCircle
  }
};

const RequirementCard: React.FC<RequirementCardProps> = ({ data }) => {
  const status = data.status || 'info';
  const styles = STATUS_CONFIG[status];
  const MainIcon = data.icon;
  const IndicatorIcon = styles.indicatorIcon;

  return (
    <div 
      className={cn(
        "group relative flex flex-col p-6 rounded-3xl transition-all duration-300 border min-w-0",
        "hover:shadow-lg hover:-translate-y-1 cursor-default",
        styles.bg,
        styles.border
      )}
    >
      <div className="flex items-start justify-between mb-6">
        {/* Main Icon Box */}
        <div className={cn(
          "w-14 h-14 rounded-2xl flex items-center justify-center shadow-md transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3",
          styles.iconBg,
          styles.iconColor
        )}>
          <MainIcon size={26} strokeWidth={2} />
        </div>

        {/* Status Pill */}
        <div className={cn(
          "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest border flex items-center gap-1.5 bg-white/60 backdrop-blur-sm",
          styles.textColor,
          styles.border
        )}>
           <IndicatorIcon size={12} />
           {status === 'success' ? 'Qualified' : status === 'required' ? 'Mandatory' : 'Criteria'}
        </div>
      </div>

      {/* Content */}
      <div>
        <h3 className="text-xs font-bold tracking-[0.2em] uppercase text-slate-500 mb-2 font-space-grotesk">
          {data.label}
        </h3>
        <p className={cn(
          "text-2xl font-500 font-instrument-sans leading-tight mb-2",
          "text-slate-900"
        )}>
          {data.value}
        </p>
        
        {/* Details (Conditional rendering) */}
        {data.details && (
          <p className="text-sm text-slate-500 leading-relaxed border-t border-slate-200/60 pt-3 mt-2 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-300">
            {data.details}
          </p>
        )}
      </div>
    </div>
  );
};

// --- Main Export ---
export default function EligibilitySection() {
  const requirements: RequirementData[] = [
    {
      id: "1",
      label: "Academic Level",
      value: "Junior or Senior",
      icon: GraduationCap,
      status: "info",
      details: "High school class of 2025 or 2026"
    },
    {
      id: "2",
      label: "GPA Requirement",
      value: "Not Required",
      icon: CheckCircle2,
      status: "success",
      details: "We focus on your story, not just grades."
    },
    {
      id: "3",
      label: "SAT/ACT Score",
      value: "Not Required",
      icon: BookOpen,
      status: "success",
      details: "Test optional for all applicants."
    },
    {
      id: "4",
      label: "Personal Essay",
      value: "Required",
      icon: FileText,
      status: "required",
      details: "500 words on your future goals."
    },
    {
      id: "5",
      label: "Financial Need",
      value: "Required",
      icon: DollarSign,
      status: "required",
      details: "Must demonstrate need via FAFSA."
    },
    {
      id: "6",
      label: "Citizenship",
      value: "Any Status",
      icon: Globe2,
      status: "info",
      details: "US Citizens, Residents, and International."
    }
  ];

  return (
    <section id="eligibility" className="w-full mt-24 px-6 scroll-mt-24">
      <div className="max-w-7xl mx-auto">
        
        {/* Main Card Container */}
        <div className="bg-white/80 backdrop-blur-2xl rounded-[40px] p-8 md:p-12 lg:p-16 shadow-[0px_40px_100px_-12px_rgba(0,0,0,0.1)] border border-white/60 relative overflow-hidden">
          
          {/* Header Section */}
          <div className="relative z-10 mb-6 text-center md:text-left border-b border-gray-100 pb-10">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-purple-100 shadow-sm mb-6">
              <Sparkles className="w-4 h-4 text-purple-500" />
              <span className="text-xs font-semibold tracking-wide uppercase text-purple-600">Application Criteria</span>
            </div>
            
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-medium text-slate-900 mb-6 font-instrument-sans tracking-tight">
              Eligibility <span className="font-playfair italic text-transparent bg-gradient-to-r from-purple-600 via-pink-500 to-red-400 bg-clip-text pr-2">& Requirements</span>
            </h2>
            
            <p className="text-lg md:text-xl text-slate-500 max-w-2xl font-light leading-relaxed font-instrument-sans">
              We've simplified our process. Review the criteria below to ensure you are ready to start your journey with us.
            </p>
          </div>

          {/* Grid Section */}
          <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 lg:gap-8">
            {requirements.map((req) => (
              <RequirementCard key={req.id} data={req} />
            ))}
          </div>

          {/* Footer / Call to Action Hint */}
          <div className="mt-12 text-center relative z-10">
            <p className="text-sm text-slate-400 font-medium">
              Questions about eligibility? <a href="#" className="text-purple-600 hover:text-purple-700 underline decoration-purple-200 underline-offset-4 transition-colors">Read our full guide</a>
            </p>
          </div>
          
        </div>
      </div>
    </section>
  );
}