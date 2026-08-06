import React from 'react';

interface SectionHeaderProps {
  label: string;
  number?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  className?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  label,
  number,
  title,
  description,
  align = 'left',
  className = ''
}) => {
  return (
    <div className={`mb-12 md:mb-16 ${align === 'center' ? 'text-center max-w-2xl mx-auto' : 'max-w-3xl'} ${className}`}>
      <div className={`flex items-center gap-2 mb-3 ${align === 'center' ? 'justify-center' : ''}`}>
        {number && (
          <span className="font-mono text-xs font-bold text-[#F59E0B] tracking-wider">
            {number}
          </span>
        )}
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#F59E0B]">
          {label}
        </span>
        <div className="h-px w-8 bg-[#F59E0B]/30" />
      </div>

      <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#FFFFFF] font-display">
        {title}
      </h2>

      {description && (
        <p className="mt-4 text-base sm:text-lg text-[#B8B8B8] leading-relaxed font-sans">
          {description}
        </p>
      )}
    </div>
  );
};
