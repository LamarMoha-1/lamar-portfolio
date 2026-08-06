import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'amber' | 'neutral' | 'outline' | 'success';
  className?: string;
  icon?: React.ReactNode;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'neutral',
  className = '',
  icon
}) => {
  const variantStyles = {
    amber: 'bg-[#F59E0B]/10 text-[#F59E0B] border-[#F59E0B]/30',
    neutral: 'bg-[#171717] text-[#B8B8B8] border-[#2A2A2A]',
    outline: 'bg-transparent text-[#FFFFFF] border-[#2A2A2A]',
    success: 'bg-[#22C55E]/10 text-[#22C55E] border-[#22C55E]/30'
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 text-xs font-medium tracking-wide rounded-full border transition-all duration-200 whitespace-nowrap ${variantStyles[variant]} ${className}`}
    >
      {icon && <span className="inline-block shrink-0">{icon}</span>}
      <span>{children}</span>
    </span>
  );
};
