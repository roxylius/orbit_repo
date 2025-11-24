"use client";

import React, { useState } from "react";

const FAQSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: "What is Orbit AI?",
      answer: "Orbit AI is your intelligent college planning companion that uses advanced artificial intelligence to guide you through every step of your college journey. From finding the perfect schools that match your goals to discovering scholarships you qualify for, Orbit AI provides personalized recommendations and expert guidance tailored to your unique profile and aspirations."
    },
    {
      question: "How accurate are the college matches and scholarship recommendations?",
      answer: "Our AI analyzes thousands of data points including your academic performance, extracurriculars, interests, and preferences to provide highly accurate matches. We continuously update our database with the latest information from over 4,000 colleges and 50,000+ scholarships. Our algorithm has a 92% satisfaction rate among students who found their recommendations helpful and relevant to their college goals."
    },
    {
      question: "Can parents and counselors use Orbit too?",
      answer: "Absolutely! Orbit AI offers collaborative features that allow parents and counselors to support students throughout their college journey. Parents can access a dedicated dashboard to track their student&apos;s progress, view recommendations, and receive important deadline reminders. Counselors can manage multiple students, share resources, and provide personalized guidance all within the platform."
    },
    {
      question: "Do I need prior experience to use Orbit AI?",
      answer: "Not at all! Orbit AI is designed to be intuitive and user-friendly for everyone, regardless of their tech experience or college knowledge. Our step-by-step onboarding process walks you through setting up your profile, and our AI assistant is always available to answer questions in plain language. Whether you&apos;re just starting to think about college or in the middle of applications, Orbit AI meets you where you are."
    },
    {
      question: "Is my data safe?",
      answer: "Yes, your privacy and security are our top priorities. We use bank-level 256-bit encryption to protect all your personal information and academic data. We never sell your information to third parties, and you have full control over what data you share. Our platform is FERPA compliant and regularly audited by independent security experts to ensure your information stays safe and confidential."
    },
    {
      question: "How much does Orbit AI cost?",
      answer: "Orbit AI offers flexible pricing to fit different needs. Our Basic plan is free forever and includes college search, basic scholarship matching, and deadline tracking. Our Premium plan is $19.99/month and includes advanced AI counseling, unlimited essay reviews, and personalized application strategies. We also offer a comprehensive Pro plan at $49.99/month with one-on-one expert counselor sessions. Students with financial need can apply for our scholarship program for discounted or free access."
    },
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="w-full py-8 px-4 sm:px-20 pb-[140px]">
      <div className="flex flex-col items-center gap-[60px]">
        <div className="flex flex-col items-center gap-4 w-full">
          <div className="flex h-9 px-4 py-1 items-center gap-1.5 rounded-[32px] border border-[#E3EAF1] bg-white/30">
            <div className="flex w-[18px] h-[18px] justify-center items-center bg-white">
              <svg 
                width="17" 
                height="12" 
                viewBox="0 0 17 12" 
                fill="none" 
                xmlns="http://www.w3.org/2000/svg"
                className="w-4 h-3"
              >
                <path 
                  d="M8.0625 0C10.7145 3.37337e-05 12.7266 1.4287 14.0459 2.79688C14.7088 3.48436 15.2106 4.17003 15.5469 4.68359C15.7153 4.94089 15.8431 5.15675 15.9297 5.30957C15.9713 5.38305 16.0373 5.50815 16.0625 5.55566L16.0654 5.56055C16.1394 5.70845 16.1441 5.88217 16.0791 6.03418L16.0762 6.04004C16.0538 6.08852 15.996 6.21591 15.959 6.29004C15.8818 6.44443 15.7665 6.66178 15.6123 6.9209C15.3044 7.43822 14.8359 8.12833 14.1934 8.82031C12.9084 10.2041 10.8945 11.625 8.0625 11.625C5.2305 11.625 3.2166 10.2041 1.93164 8.82031C1.28912 8.12837 0.820644 7.43822 0.512695 6.9209C0.358483 6.66182 0.243215 6.44443 0.166016 6.29004C0.129053 6.21611 0.0703951 6.08886 0.0478516 6.04004L0.0449219 6.03418C-0.0156523 5.89278 -0.0146377 5.73224 0.0458984 5.59082L0.0478516 5.58496C0.0701847 5.5366 0.128908 5.40918 0.166016 5.33496C0.243215 5.18057 0.358483 4.96318 0.512695 4.7041C0.820644 4.18678 1.28912 3.49663 1.93164 2.80469C3.2166 1.42093 5.2305 0 8.0625 0ZM8.33984 2.96484C8.21083 2.76212 7.91417 2.76212 7.78516 2.96484L7.41211 3.55078C6.99938 4.19931 6.44931 4.74938 5.80078 5.16211L5.21484 5.53516C5.01212 5.66417 5.01212 5.96083 5.21484 6.08984L5.80078 6.46289C6.44931 6.87562 6.99938 7.42569 7.41211 8.07422L7.78516 8.66016C7.91417 8.86288 8.21083 8.86288 8.33984 8.66016L8.71289 8.07422C9.12562 7.42569 9.67569 6.87562 10.3242 6.46289L10.9102 6.08984C11.1129 5.96083 11.1129 5.66417 10.9102 5.53516L10.3242 5.16211C9.67569 4.74938 9.12562 4.19931 8.71289 3.55078L8.33984 2.96484Z" 
                  fill="#EB6DF7"
                />
              </svg>
            </div>
            <div className="text-[#636977] font-space-grotesk text-sm font-medium leading-[120%] tracking-[0.14px] uppercase">
              FAQ&apos;S
            </div>
          </div>

          <div className="flex flex-col items-center gap-4 w-full">
            <h2 className="w-full text-[#05011C] text-center font-instrument-sans text-[40px] sm:text-[48px] font-medium leading-[120%] tracking-[-0.96px]">
              Frequently Asked Questions
            </h2>
            <p className="max-w-[805px] text-[#636977] text-center font-instrument-sans text-lg font-normal leading-[160%]">
              Everything you need to know about how Orbit AI supports your college journey—from applications to scholarships.
            </p>
          </div>
        </div>

        <div className="flex px-0 sm:px-[150px] flex-col items-start gap-4 w-full">
          {faqs.map((faq, index) => (
            <div 
              key={index}
              className="flex flex-col p-8 gap-4 w-full rounded-[32px] border border-[#E3EAF1] bg-white cursor-pointer transition-all hover:shadow-md"
              onClick={() => toggleFAQ(index)}
            >
              <div className="flex justify-between items-center gap-5 w-full">
                <h3 className="flex-1 text-[#100E0E] font-instrument-sans text-2xl font-medium leading-[100%]">
                  {faq.question}
                </h3>
                <div className="flex items-center gap-2.5 flex-shrink-0">
                  <svg 
                    width="40" 
                    height="40" 
                    viewBox="0 0 40 40" 
                    fill="none" 
                    xmlns="http://www.w3.org/2000/svg"
                    className={`w-10 h-10 transition-transform duration-300 ${openIndex === index ? 'rotate-45' : ''}`}
                  >
                    <path 
                      fillRule="evenodd" 
                      clipRule="evenodd" 
                      d="M20 2.08301C10.1049 2.08301 2.08331 10.1046 2.08331 19.9997C2.08331 29.8948 10.1049 37.9163 20 37.9163C29.8951 37.9163 37.9166 29.8948 37.9166 19.9997C37.9166 10.1046 29.8951 2.08301 20 2.08301ZM21.6666 13.333C21.6666 12.4125 20.9205 11.6663 20 11.6663C19.0795 11.6663 18.3333 12.4125 18.3333 13.333V18.333H13.3333C12.4128 18.333 11.6666 19.0792 11.6666 19.9997C11.6666 20.9202 12.4128 21.6663 13.3333 21.6663H18.3333V26.6663C18.3333 27.5868 19.0795 28.333 20 28.333C20.9205 28.333 21.6666 27.5868 21.6666 26.6663V21.6663H26.6666C27.5871 21.6663 28.3333 20.9202 28.3333 19.9997C28.3333 19.0792 27.5871 18.333 26.6666 18.333H21.6666V13.333Z" 
                      fill="#100E0E"
                    />
                  </svg>
                </div>
              </div>
              
              {openIndex === index && (
                <div className="text-[#636977] font-instrument-sans text-base leading-[160%] pt-2">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
