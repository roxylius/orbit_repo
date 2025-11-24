"use client";

import React, { useState } from "react";
import { ChevronDown, Sparkles, MessageCircleQuestion, ArrowRight } from "lucide-react";
import { cn } from "../../lib/utils";
import { FAQ } from "../../data/scholarshipData";

interface StudentFAQSectionProps {
  faqs?: FAQ[];
}

export default function StudentFAQSection({ faqs: propFaqs }: StudentFAQSectionProps) {
  const [openIndex, setOpenIndex] = useState<number>(-1);

  // Default FAQs if none provided
  const defaultFaqs: FAQ[] = [
    {
      question: "How do students describe the academic rigor and teaching style?",
      answer: "The academic environment is both challenging and rewarding. Professors are experts in their fields and often engage students with interactive lessons and constructive feedback. Students appreciate the opportunity to explore topics deeply and enjoy the intellectual rigor."
    },
    {
      question: "What do students say about housing and residential life?",
      answer: "Residential life is a core part of the experience, with most students living on campus. The housing system fosters a strong sense of community, though some note that older buildings could use renovations."
    },
    {
      question: "How do students describe the campus environment?",
      answer: "The campus is described as historic and beautiful, located conveniently near urban amenities while maintaining a distinct collegiate atmosphere. Green spaces are popular for studying and socializing."
    },
    {
      question: "What is the social and community atmosphere like?",
      answer: "The community is diverse and driven. There are countless clubs and organizations, making it easy to find your niche. The atmosphere can be competitive, but students generally support one another's ambitions."
    },
    {
      question: "What do students say about dining and food options?",
      answer: "Dining options are varied, with a focus on sustainable and healthy choices. While the dining halls are social hubs, some students wish for more late-night options and greater variety in rotating menus."
    }
  ];

  const faqs = propFaqs || defaultFaqs;

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  return (
    <div id="faq" className="bg-white/80 backdrop-blur-2xl rounded-[40px] p-8 my-25 md:p-12 shadow-[0px_40px_100px_-12px_rgba(0,0,0,0.1)] border border-white/60 relative overflow-hidden scroll-mt-24">
      
      {/* Decorative Blur */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-purple-50/50 rounded-full blur-3xl -translate-y-1/2 -translate-x-1/3 pointer-events-none" />

      <div className="relative z-10 flex flex-col gap-8 md:gap-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row gap-6 md:gap-8 border-b border-slate-200/60 pb-8 md:pb-10">
          {/* Icon */}
          <div className="w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center shrink-0 shadow-lg shadow-purple-500/20 text-white">
            <MessageCircleQuestion className="w-7 h-7 md:w-8 md:h-8" strokeWidth={1.5} />
          </div>

          {/* Text Content */}
          <div className="flex flex-col gap-3 flex-1">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-medium font-sans text-slate-900 tracking-tight">
              Frequently Asked <span className="font-playfair italic text-transparent bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text">Questions</span>
            </h2>
            <p className="text-slate-500 font-light text-base md:text-lg leading-relaxed max-w-2xl">
              Insights gathered from current students to help you understand the program experience better.
            </p>
          </div>
        </div>

        {/* FAQ Items */}
        <div className="flex flex-col gap-4">
          {faqs.map((faq, index) => {
             const isOpen = openIndex === index;
             return (
                <div 
                  key={index} 
                  className={cn(
                    "group rounded-2xl border transition-all duration-300 overflow-hidden",
                    isOpen 
                      ? "bg-white border-purple-100 shadow-sm" 
                      : "bg-transparent border-transparent hover:bg-slate-50/50 hover:border-slate-200/50"
                  )}
                >
                  <button 
                    className="w-full flex justify-between items-start gap-4 p-5 md:p-6 text-left cursor-pointer focus:outline-none"
                    onClick={() => toggleFAQ(index)}
                  >
                    <h3 className={cn(
                        "flex-1 font-sans text-base md:text-lg font-medium transition-colors leading-relaxed pr-4",
                        isOpen ? "text-purple-900" : "text-slate-700 group-hover:text-slate-900"
                    )}>
                      {faq.question}
                    </h3>
                    <div className={cn(
                        "flex items-center justify-center w-6 h-6 rounded-full border transition-all duration-300 mt-0.5 shrink-0",
                        isOpen 
                            ? "bg-purple-100 border-purple-200 text-purple-600 rotate-180" 
                            : "bg-white border-slate-200 text-slate-400 group-hover:border-slate-300"
                    )}>
                        <ChevronDown className="w-4 h-4" />
                    </div>
                  </button>

                  <div 
                    className={cn(
                        "grid transition-[grid-template-rows] duration-300 ease-in-out",
                        isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                    )}
                  >
                    <div className="overflow-hidden">
                       <div className="px-5 md:px-6 pb-6 pt-0">
                           <p className="text-slate-500 font-sans text-base leading-relaxed mb-6 font-light">
                             {faq.answer}
                           </p>

                           {/* AI Summary Box */}
                           <div className="flex p-4 rounded-xl bg-gradient-to-br from-purple-50/80 to-pink-50/80 border border-purple-100/50 gap-3">
                             <Sparkles className="w-4 h-4 text-purple-500 flex-shrink-0 mt-0.5" />
                             <p className="flex-1 text-slate-600 font-sans text-xs md:text-sm leading-relaxed">
                               Summary generated from student reviews. <span className="text-purple-600 font-semibold cursor-pointer hover:underline decoration-purple-300 underline-offset-2">Report inaccuracies</span>.
                             </p>
                           </div>
                       </div>
                    </div>
                  </div>
                </div>
             );
          })}
        </div>

        {/* Footer Link */}
        {/* <div className="pl-2">
            <button className="group inline-flex items-center gap-2 text-sm font-bold bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent transition-opacity hover:opacity-80">
              View all questions
              <ArrowRight className="w-4 h-4 text-pink-500 transition-transform group-hover:translate-x-1" />
            </button>
        </div> */}
      </div>
    </div>
  );
};
