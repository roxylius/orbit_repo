import { Clock, DollarSign, Users, Info } from "lucide-react";

export default function ScholarshipMiniCards() {
  return (
    <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">

      {/* Card 1 - Program Name */}
      <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
        <div className="flex items-center gap-2 text-xs text-gray-500 mb-1">
          <Clock className="w-4 h-4" />
          <span>Program Name</span>
        </div>

        <div className="text-base font-semibold text-[#100E0E] leading-snug">
          Summer Undergraduate Research Fellowship Program
        </div>

        <div className="flex items-center gap-1.5 text-[0.7rem] text-gray-500 mt-3">
          <Info className="w-3.5 h-3.5" />
          <span>Fellowship Program</span>
        </div>
      </div>

      {/* Card 2 - Award Amount */}
      <div className="bg-white rounded-2xl p-1 shadow-sm border border-gray-100">
        <div className="flex items-center gap-1 text-xs text-gray-500 mb-1">
          <DollarSign className="w-4 h-4" />
          <span>Award Amount</span>
        </div>

        <div className="text-base font-semibold text-[#100E0E] leading-snug">
          Up to $6,000
        </div>

        <div className="flex items-center gap-1.5 text-[0.7rem] text-gray-500 mt-3">
          <Info className="w-3.5 h-3.5" />
          <span>Stipend / Financial Support</span>
        </div>
      </div>

      {/* Card 3 - Academic Eligibility */}
      <div className="bg-white rounded-sm p-5 shadow-sm border border-gray-100">
        <div className="flex items-center gap-2 text-xs text-gray-500 mb-1">
          <Users className="w-4 h-4" />
          <span>Academic Eligibility</span>
        </div>

        <div className="text-base font-semibold text-[#100E0E] leading-snug">
          Junior · Senior
        </div>

        <div className="flex items-center gap-1.5 text-[0.7rem] text-gray-500 mt-3">
          <Info className="w-3.5 h-3.5" />
          <span>Essay · Transcript · Resume</span>
        </div>
      </div>

    </section>
  );
}
