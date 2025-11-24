"use client";

import React, { useState } from "react";
import { ChevronUp, ChevronDown, Sparkles } from "lucide-react";

const StudentFAQSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number>(0);

  const faqs = [
    {
      question: "How do students describe the academic rigor and teaching style at Harvard University?",
      answer: "Harvard University offers an academic environment that is both challenging and rewarding. Professors are experts in their fields and often engage students with interactive lessons and constructive feedback.  Students appreciate the opportunity to explore topics deeply and enjoy the intellectual rigor, even though the coursework can be demanding compared to high school."
    },
    {
      question: "What do student say about housing and residential life at Harvard University?",
      answer: ""
    },
    {
      question: "How do students describe the campus environment and location of Harvard?",
      answer: ""
    },
    {
      question: "What is the social and community atmosphere like at Harvard University?",
      answer: ""
    },
    {
      question: "What do students say about dining and food options at Harvard Univesity?",
      answer: ""
    }
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  return (
    <section id="faqs" className="w-full scroll-mt-24">
      <div className="max-w-[1016px] mx-auto">
        <div className="flex flex-col gap-9 bg-white/80 backdrop-blur-2xl rounded-[40px] p-8 md:p-12 shadow-[0px_40px_100px_-12px_rgba(0,0,0,0.1)] border border-white/60">
          {/* Header */}
          <div className="flex gap-6 pb-9 border-b border-[#E0E0E0]">
            {/* Icon */}
            <div className="flex w-8 h-8 md:w-10 md:h-10 justify-center items-center flex-shrink-0">
              <svg width="32" height="30" viewBox="0 0 43 41" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                <path d="M17.0537 0.138184C19.9497 -0.0458147 23.0178 -0.0458113 25.9277 0.138184C35.0257 0.748183 42.3261 8.14235 42.9102 17.3403C43.0141 19.0782 43.0141 20.8341 42.9102 22.5659C42.3242 31.7679 35.0256 39.162 25.9336 39.772C23.0177 39.976 19.9438 39.976 17.0459 39.772C15.8879 39.7 14.6597 39.4199 13.5977 38.9819L13.3516 38.8804C13.0737 38.7664 12.79 38.6488 12.582 38.5708C12.4201 38.6807 12.2059 38.8321 11.9961 38.98L11.8721 39.0679C10.1281 40.3659 8.12934 40.9985 5.77734 40.9985L5.78223 40.9946C5.67427 40.9946 5.56601 40.9947 5.45605 40.9907L5.2998 40.9868C3.93383 40.9448 2.75203 40.9061 2.04004 39.7661C2.0281 39.7462 2.01585 39.7245 2.00391 39.7046C1.32991 38.5006 1.91745 37.3919 2.73145 35.8579L2.76758 35.7905C3.43358 34.5405 4.08777 32.8099 3.46777 31.6079C1.406 28.5361 0.266187 25.4966 0.078125 22.5708C-0.025875 20.8328 -0.025875 19.0762 0.078125 17.3442C0.664251 8.14238 7.96182 0.746201 17.0537 0.138184ZM25.7334 3.12646C22.9516 2.9525 20.0159 2.95248 17.248 3.12646C9.65819 3.63446 3.55953 9.82412 3.06934 17.5239C2.97334 19.1079 2.97334 20.7904 3.06934 22.3784C3.22334 24.7804 4.21009 27.3428 5.99609 29.9888C6.01993 30.0245 6.04356 30.0623 6.06543 30.1021C7.12343 32.014 6.90597 34.4008 5.41797 37.1948L5.38184 37.2603C5.25587 37.4962 5.12375 37.7462 5.00977 37.9722V37.9741C5.13568 37.9801 5.26763 37.9828 5.39355 37.9868L5.54004 37.9907C7.37797 38.0327 8.79174 37.6199 10.0957 36.6479C10.1056 36.642 10.1141 36.6344 10.124 36.6284L10.2598 36.5327C11.1318 35.9127 11.57 35.6003 12.166 35.5083C12.818 35.4104 13.3801 35.6401 14.5 36.1021L14.7441 36.2026C15.4981 36.5145 16.4083 36.72 17.2441 36.772C20.018 36.9659 22.9477 36.9679 25.7275 36.772H25.7314C33.3274 36.264 39.424 30.0725 39.916 22.3745C40.012 20.7905 40.012 19.108 39.916 17.52C39.4258 9.82622 33.3273 3.63646 25.7334 3.12646ZM21.5098 24.9849C22.3378 24.9849 23.0098 25.6569 23.0098 26.4849C23.0097 27.3128 22.3377 27.9849 21.5098 27.9849C20.6818 27.9849 20 27.3128 20 26.4849C20 25.6569 20.6622 24.9849 21.4902 24.9849H21.5098ZM21.4922 10.9849C23.9741 10.985 25.9922 13.039 25.9922 15.5649C25.9922 16.4309 25.7482 17.279 25.2842 18.021C24.9802 18.4989 24.6319 18.9427 24.2959 19.3706C23.6559 20.1866 22.9922 21.0311 22.9922 21.7251V22.4849C22.9922 23.3128 22.3201 23.9848 21.4922 23.9849C20.6642 23.9849 19.9922 23.3128 19.9922 22.4849V21.7251C19.9922 19.9933 21.0236 18.679 21.9355 17.519C22.2395 17.1311 22.5282 16.7653 22.7441 16.4233C22.9021 16.1714 22.9922 15.8629 22.9922 15.5649C22.9922 14.693 22.3201 13.985 21.4922 13.9849C20.6642 13.9849 19.9922 14.6929 19.9922 15.5649C19.9922 16.4368 19.3201 17.0648 18.4922 17.0649C17.6642 17.0649 16.9922 16.3929 16.9922 15.5649C16.9922 13.0389 19.0102 10.9849 21.4922 10.9849Z" fill="#EB6DF7"/>
              </svg>
            </div>

            {/* Text Content */}
            <div className="flex flex-col gap-5 flex-1">
              <h2 className="text-[#0D0D0D] font-instrument-sans text-xl md:text-2xl font-medium leading-[120%] tracking-[-0.48px]">
                FAQs answered by students
              </h2>
              <p className="text-[#404040] font-sans text-xs md:text-sm leading-[150%]">
                Niche&apos;s Q&A provides peer-to-peer insights from current <span className="font-semibold">Harvard University </span>students, answering common questions about campus life.
              </p>
            </div>
          </div>

          {/* FAQ Items */}
          {faqs.map((faq, index) => (
            <div key={index} className="flex flex-col gap-9 pb-6 border-b border-[#E0E0E0]">
              <div 
                className="flex justify-between items-start gap-9 cursor-pointer"
                onClick={() => toggleFAQ(index)}
              >
                <h3 className="flex-1 text-[#404040] font-sans text-sm md:text-base font-medium leading-[140%]">
                  {faq.question}
                </h3>
                {openIndex === index ? (
                  <ChevronUp className="w-4 h-4 md:w-5 md:h-5 flex-shrink-0 mt-1" />
                ) : (
                  <ChevronDown className="w-4 h-4 md:w-5 md:h-5 flex-shrink-0 mt-1" />
                )}
              </div>

              {openIndex === index && faq.answer && (
                <div className="flex flex-col gap-9">
                  <p className="text-[#404040] font-sans text-xs md:text-sm leading-[150%]">
                    {faq.answer}
                  </p>

                  {/* AI Disclaimer Box */}
                  <div className="flex p-4 md:p-6 items-center gap-4 rounded-xl bg-gradient-to-b from-[#F2FBFF] to-[#FEF7F1]">
                    <Sparkles className="w-4 h-4 flex-shrink-0" />
                    <p className="flex-1 text-[#404040] font-sans text-[10px] md:text-xs leading-[150%]">
                      Question summaries are AI generated from the text of student reviews on Niche. <span className="text-[#EB6DF7] font-semibold">Report</span> summary inaccuracies.
                    </p>
                  </div>
                </div>
              )}
            </div>
          ))}

          {/* View All Questions Link */}
          <button className="flex items-center gap-2 self-start">
            <span className="font-sans text-xs md:text-sm font-semibold leading-[150%] bg-gradient-to-r from-[#6459E7] via-[#F44DE1] to-[#F16D6F] bg-clip-text text-transparent">
              View all questions
            </span>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M6.60372 8.55529C6.7256 8.71666 7.08951 9.1984 7.30624 9.47611C7.74031 10.0323 8.33342 10.7714 8.97323 11.5083C9.61627 12.2489 10.2918 12.9702 10.8919 13.5005C11.1928 13.7663 11.4571 13.9684 11.6753 14.0999C11.8804 14.2235 12.0016 14.2493 12.0016 14.2493C12.0016 14.2493 12.1192 14.2235 12.3244 14.0999C12.5425 13.9684 12.8068 13.7663 13.1078 13.5005C13.7079 12.9702 14.3834 12.2489 15.0264 11.5083C15.6662 10.7714 16.2593 10.0323 16.6934 9.47608C16.9101 9.19837 17.2735 8.7173 17.3954 8.55593C17.6411 8.22241 18.1111 8.15047 18.4446 8.3961C18.7781 8.64173 18.8494 9.11123 18.6037 9.44476L18.6018 9.4473C18.474 9.61655 18.0971 10.1156 17.8759 10.3989C17.4321 10.9677 16.8216 11.7286 16.1591 12.4917C15.4997 13.2511 14.7741 14.0298 14.101 14.6245C13.7653 14.9212 13.425 15.1879 13.0988 15.3845C12.7932 15.5687 12.4063 15.75 11.9998 15.75C11.5933 15.75 11.2064 15.5687 10.9008 15.3845C10.5747 15.1879 10.2344 14.9212 9.89869 14.6245C9.22557 14.0298 8.4999 13.2511 7.84058 12.4917C7.17803 11.7286 6.5676 10.9677 6.12372 10.399C5.90243 10.1154 5.52551 9.61637 5.39793 9.44747L5.39628 9.44528C5.15064 9.11176 5.22154 8.64179 5.55506 8.39615C5.88857 8.15053 6.35808 8.22179 6.60372 8.55529Z" fill="url(#paint0_linear_824_5508)"/>
              <defs>
                <linearGradient id="paint0_linear_824_5508" x1="5.25" y1="15.75" x2="5.56755" y2="7.72818" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#6459E7"/>
                  <stop offset="0.502221" stopColor="#F44DE1"/>
                  <stop offset="1" stopColor="#F16D6F"/>
                </linearGradient>
              </defs>
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
};

export default StudentFAQSection;
