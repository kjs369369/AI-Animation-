import React from 'react';

interface MagicContainerProps {
  children: React.ReactNode;
}

export const MagicContainer: React.FC<MagicContainerProps> = ({ children }) => {
  return (
    <div className="min-h-screen p-4 md:p-10 flex justify-center bg-gray-950">
      <div className="max-w-4xl w-full parchment-bg p-6 md:p-16 relative rounded-sm">
        {children}
      </div>
    </div>
  );
};
