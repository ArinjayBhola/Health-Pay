import React from 'react';

interface SectionHeaderProps {
  title: string;
  icon: React.ElementType;
}

const SectionHeader = ({ title, icon: Icon }: SectionHeaderProps) => (
  <div className="flex items-center space-x-2 mb-4 text-slate-800">
    <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center">
      <Icon className="w-4 h-4 text-blue-600" />
    </div>
    <h2 className="text-lg font-bold tracking-tight">{title}</h2>
  </div>
);

export default SectionHeader;
