import React from "react";
import { ExternalLink, Heart, Building2 } from "lucide-react";

export default function SponsorCard() {
  return (
    <div id="sponsor-info" className="bg-white/80 backdrop-blur-2xl rounded-[40px] p-8 mt-25 md:p-12 shadow-[0px_40px_100px_-12px_rgba(0,0,0,0.1)] border border-white/60 relative overflow-hidden group scroll-mt-24">
      
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-pink-50/60 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none transition-transform duration-700 group-hover:scale-110" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-50/60 rounded-full blur-3xl translate-y-1/3 -translate-x-1/3 pointer-events-none" />

      <div className="relative z-10">
        {/* Header Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-pink-50 border border-pink-100 shadow-sm mb-8 transition-colors hover:bg-pink-100/80">
          <Heart className="w-4 h-4 text-pink-500 fill-pink-500" />
          <span className="text-xs font-semibold tracking-wide uppercase text-pink-600">Our Partner</span>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 lg:items-start">
          {/* Logo Section - Left Column on Large Screens */}
          <div className="shrink-0 flex flex-col items-center lg:items-start gap-4">
             <div className="w-24 h-24 rounded-3xl flex items-center justify-center bg-white border border-slate-100 shadow-xl shadow-purple-500/5 transform transition-transform duration-500 group-hover:scale-105 group-hover:rotate-3">
                <Building2 className="w-10 h-10 text-slate-400" strokeWidth={1.5} />
             </div>
          </div>

          {/* Content Section */}
          <div className="flex-1 space-y-6 text-center lg:text-left">
            <div>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-medium font-sans text-slate-900 mb-2 tracking-tight">
                American Bar <span className="font-playfair italic text-transparent bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text">Foundation</span>
              </h2>
              <p className="text-lg font-medium text-slate-500">
                Official Program Sponsor
              </p>
            </div>

            <div className="font-sans text-base md:text-lg leading-[170%] text-slate-600 font-light space-y-4">
              <p>
                The American Bar Foundation (ABF) is a research institute committed to the principle that a deep understanding of the law is vital to a more just, equitable world. ABF is a nonprofit organization and receives primary funding from the American Bar Endowment (ABE) and the Fellows of the American Bar Foundation.
              </p>
              <p>
                 The ABF also receives generous grants for individual research projects from national agencies such as the National Science Foundation, the JPB Foundation, the AccessLex Institute, the National Endowment for the Humanities, and the Law School Admissions Council.
              </p>
            </div>

            <div className="pt-2 flex justify-center lg:justify-start">
               <a 
                 href="http://www.americanbarfoundation.org/" 
                 target="_blank"
                 rel="noopener noreferrer"
                 className="group/btn inline-flex items-center gap-2.5 text-sm font-bold text-slate-700 bg-white border border-slate-200 pl-6 pr-5 py-3 rounded-2xl shadow-sm hover:shadow-md hover:border-purple-200 hover:text-purple-700 transition-all duration-300"
               >
                 Visit Website
                 <div className="bg-slate-100 rounded-lg p-1 group-hover/btn:bg-purple-100 transition-colors">
                    <ExternalLink className="w-3.5 h-3.5" />
                 </div>
               </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}