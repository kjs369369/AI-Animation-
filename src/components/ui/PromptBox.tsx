import React from 'react';
import { clsx } from 'clsx';
import { MagicButton } from './MagicButton';

interface PromptBoxProps {
  content: string;
  onCopy: () => void;
  colorTheme: 'blue' | 'red' | 'green' | 'yellow';
}

export const PromptBox: React.FC<PromptBoxProps> = ({ content, onCopy, colorTheme }) => {
  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(content);
      onCopy();
    } catch (err) {
      console.error('Failed to copy class content:', err);
    }
  };

  const themeStyles = {
    blue: {
      box: "border-[--color-dark-navy]",
      text: "text-[--color-pure-black]",
      highlight: "text-blue-800",
      btnVariant: 'primary' as const,
      btnStyle: { background: "var(--color-dark-navy)" }
    },
    red: {
      box: "border-[--color-hogwarts-burgundy]",
      text: "text-[--color-pure-black]",
      highlight: "text-red-700",
      btnVariant: 'primary' as const,
      btnStyle: undefined
    },
    green: {
      box: "border-[--color-slytherin-green]",
      text: "text-[--color-pure-black]",
      highlight: "text-[--color-slytherin-green]",
      btnVariant: 'primary' as const,
      btnStyle: { background: "var(--color-slytherin-green)" }
    },
    yellow: {
      box: "border-[--color-hogwarts-gold]",
      text: "text-[--color-pure-black]",
      highlight: "text-[--color-hogwarts-gold]",
      btnVariant: 'primary' as const,
      btnStyle: { background: "var(--color-hogwarts-gold)", color: "black", borderColor: "black" }
    }
  };

  const theme = themeStyles[colorTheme];

  // Simple parser to highlight <...> text if needed, or just render as pre-wrap
  // For now, rendering as plain text with pre-wrap
  
  return (
    <div className="relative">
      <div 
        className={clsx(
          "p-6 rounded-xl mb-5 shadow-inner border-l-6 bg-black/5 font-sans font-bold text-lg leading-relaxed whitespace-pre-wrap",
          theme.box,
          theme.text
        )}
      >
        {content}
      </div>
      <MagicButton 
        onClick={handleCopy} 
        variant={theme.btnVariant}
        style={theme.btnStyle}
        className="px-10 py-4 rounded-full shadow-lg"
      >
        주문 복사 (Copy)
      </MagicButton>
    </div>
  );
};
