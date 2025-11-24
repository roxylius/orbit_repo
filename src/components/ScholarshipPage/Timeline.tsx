"use client";

import React from "react";
import { Clock, Calendar, Mail, Flag } from "lucide-react";
import { cn } from "../../lib/utils";

interface TimelineItem {
  id: string;
  date: string;
  title: string;
  description: string;
  status?: 'completed' | 'current' | 'upcoming';
}

interface TimelineProps {
  items?: TimelineItem[];
  className?: string;
}

export default function Timeline({ className }: TimelineProps) {
  // Hardcoded data as requested
  const items: TimelineItem[] = [
    {
      id: "1",
      date: "April 15",
      title: "Application Deadline",
      description: "Final day to submit your personal statement, transcripts, and financial documents. The portal closes at 11:59 PM EST.",
      status: "current"
    },
    {
      id: "2",
      date: "Rolling",
      title: "Review Process",
      description: "Applications are reviewed by our committee on a rolling basis. Early submission is encouraged to ensure complete documentation.",
      status: "upcoming"
    },
    {
      id: "3",
      date: "May 2025",
      title: "Decision Notification",
      description: "All applicants will receive an official decision letter via email. Selected fellows will receive onboarding details shortly after.",
      status: "upcoming"
    }
  ];

  return (
    <div id="timeline" className={cn("w-full max-w-4xl mt-25 mx-auto bg-white/80 backdrop-blur-2xl rounded-[40px] p-8 md:p-12 shadow-[0px_40px_100px_-12px_rgba(0,0,0,0.1)] border border-white/60 scroll-mt-24", className)}>
      <div className="mb-10 text-center md:text-left">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-medium font-sans text-slate-900 mb-3 tracking-tight">
          Application <span className="font-playfair italic text-transparent bg-gradient-to-r from-emerald-600 to-emerald-500 bg-clip-text">Timeline</span>
        </h2>
        <p className="text-slate-500 font-light text-lg">
          Key dates and milestones for the upcoming cycle.
        </p>
      </div>

      <div className="relative">
        {/* Continuous Vertical Line Background - Green to Red Gradient */}
        <div className="absolute left-[19px] md:left-[120px] top-6 bottom-12 w-0.5 bg-gradient-to-b from-emerald-500 to-rose-500 md:block hidden" />
        {/* Mobile Line */}
        <div className="absolute left-[19px] top-6 bottom-12 w-0.5 bg-gradient-to-b from-emerald-500 to-rose-500 block md:hidden" />

        <div className="space-y-8 relative">
          {items.map((item, index) => {
            const isFirst = index === 0;
            const isLast = index === items.length - 1;
            
            // Styling Logic based on Position
            let theme = {
                text: "text-slate-600",
                subText: "text-slate-400",
                cardBg: "bg-white",
                cardBorder: "border-slate-200/60 hover:border-slate-300",
                cardShadow: "shadow-sm hover:shadow-md",
                dotBorder: "border-slate-300",
                dotBg: "bg-slate-300",
                iconBg: "bg-slate-50",
                iconColor: "text-slate-400"
            };

            if (isFirst) {
                theme = {
                    text: "text-emerald-700",
                    subText: "text-emerald-600/70",
                    cardBg: "bg-emerald-50/30",
                    cardBorder: "border-emerald-200 hover:border-emerald-300",
                    cardShadow: "shadow-[0_8px_30px_-6px_rgba(16,185,129,0.1)]",
                    dotBorder: "border-emerald-500",
                    dotBg: "bg-emerald-500",
                    iconBg: "bg-emerald-100/50",
                    iconColor: "text-emerald-600"
                };
            } else if (isLast) {
                theme = {
                    text: "text-rose-700",
                    subText: "text-rose-600/70",
                    cardBg: "bg-rose-50/30",
                    cardBorder: "border-rose-200 hover:border-rose-300",
                    cardShadow: "shadow-[0_8px_30px_-6px_rgba(244,63,94,0.1)]",
                    dotBorder: "border-rose-500",
                    dotBg: "bg-rose-500",
                    iconBg: "bg-rose-100/50",
                    iconColor: "text-rose-600"
                };
            }

            return (
              <div key={item.id} className="relative grid grid-cols-[auto_1fr] md:grid-cols-[120px_auto_1fr] gap-6 md:gap-10 group">
                
                {/* 1. Date Section (Left on Desktop) */}
                {/* Updated padding top to pt-8 to align with card content baseline */}
                <div className="hidden md:flex flex-col items-end pt-8 pr-16">
                  <span className={cn(
                    "text-lg font-bold font-sans tracking-tight transition-colors whitespace-nowrap",
                    theme.text
                  )}>
                    {item.date}
                  </span>
                  <span className={cn("text-xs font-bold uppercase tracking-wider mt-1", theme.subText)}>
                    {isFirst ? "Start" : isLast ? "End" : `Step ${index + 1}`}
                  </span>
                </div>

                {/* 2. Timeline Node/Indicator */}
                {/* Updated padding top to pt-4 md:pt-6 to align with card content baseline */}
                <div className="flex flex-col items-center pt-4 md:pt-6">
                  <div className={cn(
                    "relative z-10 flex items-center justify-center w-10 h-10 rounded-full border-[3px] bg-white transition-all duration-300 shadow-sm",
                    theme.dotBorder,
                    (isFirst || isLast) ? "scale-110" : ""
                  )}>
                    <div className={cn(
                        "w-3 h-3 rounded-full transition-colors", 
                        (isFirst || isLast) ? theme.dotBg : "bg-slate-300"
                    )} />
                  </div>
                </div>

                {/* 3. Content Card (Right) */}
                <div className="pb-2">
                  <div className={cn(
                    "relative p-6 md:p-8 rounded-3xl border transition-all duration-300",
                    theme.cardBg,
                    theme.cardBorder,
                    theme.cardShadow
                  )}>
                    {/* Mobile Date (Visible only on small screens) */}
                    <div className="md:hidden flex items-center gap-2 mb-3">
                      <span className={cn(
                          "px-2.5 py-0.5 rounded-md text-sm font-bold border", 
                          theme.cardBg, theme.cardBorder, theme.text
                        )}>
                        {item.date}
                      </span>
                       <span className={cn("text-[10px] font-bold uppercase tracking-wider", theme.subText)}>
                        {isFirst ? "Start" : isLast ? "End" : `Step ${index + 1}`}
                      </span>
                    </div>

                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <h3 className="text-xl font-bold font-sans text-slate-900 mb-2">
                          {item.title}
                        </h3>
                        <p className="text-slate-500 leading-relaxed font-light text-base">
                          {item.description}
                        </p>
                      </div>
                      
                      {/* Decorative Icon in Card */}
                      <div className={cn(
                        "hidden sm:flex items-center justify-center w-12 h-12 rounded-2xl shrink-0 transition-colors",
                        theme.iconBg,
                        theme.iconColor
                      )}>
                        {isFirst ? <Calendar size={22} strokeWidth={2} /> : isLast ? <Mail size={22} strokeWidth={2} /> : <Clock size={22} strokeWidth={2} />}
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
