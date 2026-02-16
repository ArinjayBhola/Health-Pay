import React from 'react';

interface InfoItemProps {
  label: string;
  value: string | number | React.ReactNode;
  icon?: React.ElementType;
}

const InfoItem = ({ label, value, icon: Icon }: InfoItemProps) => (
  <div className="flex items-start space-x-3">
    {Icon && (
      <div className="mt-0.5">
        <Icon className="w-4 h-4 text-slate-400" />
      </div>
    )}
    <div className="flex flex-col">
      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider leading-none mb-1">
        {label}
      </label>
      <div className="text-sm font-semibold text-slate-900 leading-tight">
        {value || 'N/A'}
      </div>
    </div>
  </div>
);

export default InfoItem;
