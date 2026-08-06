import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: 'amber' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  className?: string;
  as?: 'button' | 'a';
  href?: string;
  target?: string;
  rel?: string;
  download?: boolean | string;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'amber',
  size = 'md',
  icon,
  iconPosition = 'right',
  className = '',
  as = 'button',
  href,
  target,
  rel,
  download,
  ...props
}) => {
  const baseStyles = 'inline-flex items-center justify-center font-medium transition-all duration-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#F59E0B]/50 active:scale-[0.98] cursor-pointer whitespace-nowrap';

  const variantStyles = {
    amber: 'bg-[#F59E0B] text-[#0B0B0B] font-semibold hover:bg-[#FFB703] hover:shadow-[0_0_20px_rgba(245,158,11,0.3)] border border-[#F59E0B]',
    outline: 'bg-[#171717] text-[#FFFFFF] border border-[#2A2A2A] hover:border-[#F59E0B]/50 hover:bg-[#1F1F1F] hover:text-[#F59E0B]',
    ghost: 'bg-transparent text-[#B8B8B8] hover:text-[#FFFFFF] hover:bg-[#171717]'
  };

  const sizeStyles = {
    sm: 'text-xs px-3 py-1.5 gap-1.5',
    md: 'text-sm px-5 py-2.5 gap-2',
    lg: 'text-base px-6 py-3.5 gap-2.5'
  };

  const combinedClasses = `${baseStyles} ${variantStyles[variant]} ${sizeStyles[size]} ${className}`;

  const content = (
    <>
      {icon && iconPosition === 'left' && <span className="shrink-0">{icon}</span>}
      <span>{children}</span>
      {icon && iconPosition === 'right' && <span className="shrink-0 transition-transform duration-200 group-hover:translate-x-0.5">{icon}</span>}
    </>
  );

  if (as === 'a' || href) {
    return (
      <a
        href={href}
        target={target}
        rel={rel}
        download={download}
        className={`group ${combinedClasses}`}
      >
        {content}
      </a>
    );
  }

  return (
    <button className={`group ${combinedClasses}`} {...props}>
      {content}
    </button>
  );
};
