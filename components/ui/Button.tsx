import React from 'react';
import { ArrowUpRight } from 'lucide-react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'cta';
  fullWidth?: boolean;
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  fullWidth = false,
  children,
  className = '',
  ...props
}) => {
  const baseStyles = "inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-bold transition-all duration-300 transform active:scale-95 text-sm md:text-base tracking-wide uppercase";

  const variants = {
    // Primary now uses the gradient as requested
    primary: "bg-gradient-to-r from-[#8CFF33] to-[#33FFEC] text-black hover:shadow-[0_0_40px_rgba(140,255,51,0.5)] hover:brightness-125 transition-all border-none",
    cta: "bg-gradient-to-r from-[#8CFF33] to-[#33FFEC] text-black hover:shadow-[0_0_40px_rgba(51,255,236,0.7)] hover:brightness-125",
    secondary: "bg-white text-black hover:bg-gray-50 hover:shadow-lg",
    outline: "border border-gray-500 hover:border-[#8CFF33] hover:text-[#8CFF33] bg-transparent text-gray-200"
  };

  const widthClass = fullWidth ? "w-full" : "";

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${widthClass} ${className}`}
      {...props}
    >
      {children}
      {(variant === 'primary' || variant === 'cta') && <ArrowUpRight size={20} className="bg-black/10 p-0.5 rounded-full" />}
    </button>
  );
};