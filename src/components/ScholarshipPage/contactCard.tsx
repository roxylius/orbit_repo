import React from "react";
import { Mail, Phone, MapPin, Globe, User, MessageCircle, ExternalLink, ArrowRight, Building2 } from "lucide-react";

export default function ContactCard() {
  return (
    <div id="contact" className="bg-white/80 backdrop-blur-2xl rounded-[40px] p-8 mt-25 md:p-12 shadow-[0px_40px_100px_-12px_rgba(0,0,0,0.1)] border border-white/60 relative overflow-hidden">
        
        {/* Header Section */}
        <div className="mb-10 md:mb-12">
             <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-100 border border-slate-200 shadow-sm mb-6">
                <MessageCircle className="w-4 h-4 text-slate-600" />
                <span className="text-xs font-semibold tracking-wide uppercase text-slate-700">Get in Touch</span>
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-medium font-sans text-slate-900 tracking-tight">
                Contact <span className="font-playfair italic text-transparent bg-gradient-to-r from-blue-600 to-blue-400 bg-clip-text">Information</span>
            </h2>
        </div>

        <div className="flex flex-col gap-10 relative z-10">
            
            {/* Top Row: Person & Contact Actions */}
            <div className="flex flex-col lg:flex-row gap-8 lg:items-center justify-between">
                
                {/* Person Profile */}
                <div className="flex items-center gap-6">
                    <div className="w-20 h-20 rounded-full bg-slate-50 flex items-center justify-center border border-slate-200 shadow-inner shrink-0">
                         <User className="w-8 h-8 text-slate-400" strokeWidth={1.5} />
                    </div>
                    <div>
                        <h3 className="text-2xl font-bold text-slate-900 tracking-tight">Dr. Danielle Garzon</h3>
                        <p className="text-lg text-slate-500 font-medium">Program Coordinator</p>
                    </div>
                </div>

                {/* Unified Horizontal Contact Card 1: Email & Phone */}
                {/* Fixed responsiveness: Stacks vertically on small screens, row on medium+, removes fixed width to prevent overflow */}
                <div className="flex flex-col md:flex-row bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden w-full lg:w-auto lg:max-w-2xl">
                     {/* Email Section */}
                    <a href="mailto:dgarzon@abfn.org" className="flex-1 flex items-center gap-4 p-5 hover:bg-purple-50/50 transition-colors group border-b md:border-b-0 md:border-r border-slate-100">
                         <div className="w-10 h-10 rounded-xl bg-purple-50 flex items-center justify-center text-purple-600 group-hover:scale-110 transition-transform duration-300 shrink-0">
                            <Mail size={20} strokeWidth={2} />
                         </div>
                         <div className="flex-1">
                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-0.5">Email</span>
                            <span className="text-sm font-bold text-slate-900 break-all block group-hover:text-purple-700 transition-colors">dgarzon@abfn.org</span>
                         </div>
                    </a>

                     {/* Phone Section */}
                    <a href="tel:3125551298" className="flex-1 flex items-center gap-4 p-5 hover:bg-emerald-50/50 transition-colors group">
                         <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600 group-hover:scale-110 transition-transform duration-300 shrink-0">
                            <Phone size={20} strokeWidth={2} />
                         </div>
                         <div className="flex-1">
                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-0.5">Phone Number</span>
                            <span className="text-sm font-bold text-slate-900 whitespace-nowrap block group-hover:text-emerald-700 transition-colors mr-2">(312) 555-1298</span>
                         </div>
                    </a>
                </div>

            </div>

            {/* Divider */}
            <div className="h-px w-full bg-slate-200/60" />

            {/* Bottom Row: Address & Website Actions */}
            <div className="flex flex-col lg:flex-row gap-8 lg:justify-between lg:items-end">
                
                {/* Address Section */}
                <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-500 shrink-0 mt-1">
                        <MapPin size={20} strokeWidth={2} />
                    </div>
                    <div>
                         <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-2">
                            Mailing Address
                         </h4>
                         <address className="not-italic text-lg text-slate-600 font-light leading-relaxed">
                            <span className="font-semibold text-slate-900">American Bar Foundation</span><br/>
                            750 N. Lake Shore Drive<br/>
                            Chicago, IL 60611, USA
                         </address>
                    </div>
                </div>

                {/* Unified Horizontal Contact Card 2: Websites */}
                <div className="flex flex-col md:flex-row bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden w-full lg:w-auto lg:max-w-2xl">
                     {/* Program Website Section */}
                    <a href="#" className="flex-1 flex items-center gap-4 p-5 hover:bg-sky-50/50 transition-colors group border-b md:border-b-0 md:border-r border-slate-100">
                         <div className="w-10 h-10 rounded-xl bg-sky-50 flex items-center justify-center text-sky-600 group-hover:scale-110 transition-transform duration-300 shrink-0">
                            <Globe size={20} strokeWidth={2} />
                         </div>
                         <div className="flex-1">
                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-0.5">Official Link</span>
                            <span className="text-sm font-bold text-slate-900 break-words block group-hover:text-sky-700 transition-colors">Program Website</span>
                         </div>
                    </a>

                     {/* Sponsor Website Section */}
                    <a href="http://www.americanbarfoundation.org/" target="_blank" rel="noopener noreferrer" className="flex-1 flex items-center gap-4 p-5 hover:bg-pink-50/50 transition-colors group">
                         <div className="w-10 h-10 rounded-xl bg-pink-50 flex items-center justify-center text-pink-600 group-hover:scale-110 transition-transform duration-300 shrink-0">
                            <ExternalLink size={20} strokeWidth={2} />
                         </div>
                         <div className="flex-1">
                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block mb-0.5">Our Partner</span>
                            <span className="text-sm font-bold text-slate-900 break-words block group-hover:text-pink-700 transition-colors">Sponsor Website</span>
                         </div>
                    </a>
                </div>

            </div>
        </div>
    </div>
  )
}