import React from 'react';
import { twMerge } from 'tailwind-merge';

interface MagicButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'accent';
}

export const MagicButton: React.FC<MagicButtonProps> = ({ 
  children, 
  className, 
  variant = 'primary',
  ...props 
}) => {
  const baseStyles = "font-cinzel font-black uppercase border-2 transition-all duration-200 active:scale-95";
  
  const variants = {
    primary: "bg-[--color-hogwarts-burgundy] text-[--color-hogwarts-gold] border-[--color-hogwarts-gold] hover:bg-[--color-dark-navy] hover:scale-105 hover:shadow-[0_0_15px_rgba(211,166,37,0.5)]",
    secondary: "bg-[--color-slytherin-green] text-white border-white hover:bg-[--color-dark-navy]",
    accent: "bg-[--color-dark-navy] text-white border-[--color-hogwarts-gold] hover:bg-[--color-hogwarts-burgundy]"
  };

  return (
    <button 
      className={twMerge(baseStyles, variants[variant], className)}
      {...props}
    >
      {children}
    </button>
  );
};
