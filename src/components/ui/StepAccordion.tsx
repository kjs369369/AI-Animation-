import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

interface StepAccordionProps {
  id: string;
  stepNumber: number;
  title: string;
  isOpen: boolean;
  onToggle: () => void;
  colorTheme: 'blue' | 'red' | 'green' | 'yellow';
  children: React.ReactNode;
}

export const StepAccordion: React.FC<StepAccordionProps> = ({
  stepNumber,
  title,
  isOpen,
  onToggle,
  colorTheme,
  children
}) => {
  const themeStyles = {
    blue: {
      header: "bg-blue-900/10 hover:bg-blue-900/20 text-blue-900 border-blue-900",
      numberBg: "bg-blue-900",
      contentBorder: "border-blue-900/20",
      titleStart: "text-blue-900",
      titleMain: "text-blue-950"
    },
    red: {
      header: "bg-red-900/10 hover:bg-red-900/20 text-red-900 border-red-900",
      numberBg: "bg-red-800",
      contentBorder: "border-red-900/20",
      titleStart: "text-[--color-hogwarts-burgundy]",
      titleMain: "text-red-950"
    },
    green: {
      header: "bg-green-900/10 hover:bg-green-900/20 text-green-900 border-green-900",
      numberBg: "bg-green-800",
      contentBorder: "border-green-900/20",
      titleStart: "text-[--color-slytherin-green]",
      titleMain: "text-green-950"
    },
    yellow: {
      header: "bg-yellow-600/10 hover:bg-yellow-600/20 text-yellow-700 border-yellow-600",
      numberBg: "bg-yellow-600",
      contentBorder: "border-yellow-600/20",
      titleStart: "text-[--color-hogwarts-gold]",
      titleMain: "text-yellow-950"
    }
  };

  const theme = themeStyles[colorTheme];

  return (
    <div className={clsx(
      "rounded-2xl overflow-hidden shadow-md transition-all duration-300 border-2 border-transparent",
      isOpen ? "border-[--color-hogwarts-gold] bg-white/75" : "bg-white/50 border-[#b2a078]"
    )}>
      <button
        onClick={onToggle}
        className={twMerge("w-full p-6 text-left flex justify-between items-center transition-colors", theme.header)}
      >
        <div className="flex items-center">
          <span className={clsx("font-cinzel font-black text-xl mr-2", theme.titleStart)}>
            STEP {stepNumber}.
          </span>
          <h2 className={clsx("text-2xl font-black inline-block font-myeongjo", theme.titleMain)}>
            {title}
          </h2>
        </div>
        <motion.div
            animate={{ rotate: isOpen ? 180 : 0 }}
            transition={{ duration: 0.4 }}
        >
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" d="M19 9l-7 7-7-7" />
            </svg>
        </motion.div>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className={clsx("p-8 border-t", theme.contentBorder)}>
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
