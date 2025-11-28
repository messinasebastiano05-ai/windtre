import React from 'react';
import { CheckCircle2 } from 'lucide-react';

interface CoverageRowProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  limit: string;
  limitLabel: string;
  isLast?: boolean;
}

const CoverageRow: React.FC<CoverageRowProps> = ({ icon, title, description, limit, limitLabel, isLast = false }) => {
  return (
    <div className={`flex flex-col sm:flex-row items-start py-5 ${!isLast ? 'border-b border-gray-100' : ''}`}>
      {/* Icon Column */}
      <div className="w-12 text-center text-w3orange pt-1 shrink-0 mb-3 sm:mb-0">
        {icon}
      </div>

      {/* Description Column */}
      <div className="flex-1 pr-0 sm:pr-6">
        <span className="text-[15px] font-bold text-w3blue block mb-2">{title}</span>
        <div className="bg-blue-50/60 text-gray-600 text-[12px] p-3 rounded-lg leading-relaxed border-l-[3px] border-w3blue">
          <strong className="text-w3blue">Cosa significa:</strong> {description}
        </div>
      </div>

      {/* Limit & Status Column Wrapper */}
      <div className="flex w-full sm:w-auto mt-4 sm:mt-0 justify-between sm:justify-end items-start gap-4">
        <div className="w-32 text-left sm:text-right pt-1">
          <strong className="text-[13px] text-gray-800 block">{limit}</strong>
          <span className="text-[10px] text-gray-400 block">{limitLabel}</span>
        </div>
        <div className="w-12 flex justify-center pt-1 text-green-500">
          <CheckCircle2 size={22} fill="currentColor" className="text-white" strokeWidth={2.5} />
        </div>
      </div>
    </div>
  );
};

export default CoverageRow;