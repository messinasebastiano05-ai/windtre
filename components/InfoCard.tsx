import React from 'react';

interface InfoCardProps {
  title: string;
  labelColor?: string;
  children: React.ReactNode;
}

const InfoCard: React.FC<InfoCardProps> = ({ title, labelColor = "text-gray-500", children }) => {
  return (
    <div className="flex-1 bg-gray-50 border border-gray-200 rounded-xl p-4 relative">
      <div className={`text-[9px] uppercase font-extrabold tracking-wider mb-2 ${labelColor}`}>
        {title}
      </div>
      {children}
    </div>
  );
};

export default InfoCard;