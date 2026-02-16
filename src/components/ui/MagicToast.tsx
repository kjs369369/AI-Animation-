import React from 'react';
import { clsx } from 'clsx';
import { AnimatePresence, motion } from 'framer-motion';

interface MagicToastProps {
  message: string | null;
}

export const MagicToast: React.FC<MagicToastProps> = ({ message }) => {
  return (
    <AnimatePresence>
      {message && (
        <motion.div
          initial={{ opacity: 0, y: 50, x: "-50%" }}
          animate={{ opacity: 1, y: 0, x: "-50%" }}
          exit={{ opacity: 0, y: 50, x: "-50%" }}
          className={clsx(
            "fixed bottom-12 left-1/2 z-50",
            "min-w-[280px] p-5 rounded-xl",
            "bg-[--color-dark-navy] text-[--color-hogwarts-gold] border-3 border-[--color-hogwarts-gold]",
            "text-center font-black shadow-[0_20px_50px_rgba(0,0,0,0.7)]"
          )}
        >
          {message}
        </motion.div>
      )}
    </AnimatePresence>
  );
};
