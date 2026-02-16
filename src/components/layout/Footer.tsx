import React from 'react';

export const Footer: React.FC = () => {
  return (
    <div className="mt-24 text-center">
        <div className="h-1 w-full bg-gradient-to-r from-transparent via-[--color-hogwarts-burgundy] to-transparent mb-10"></div>
        <div className="space-y-3 font-black text-gray-950">
            <p className="font-myeongjo text-2xl text-[--color-hogwarts-burgundy]">출처 : © JOVELY CLASS</p>
            <p className="text-lg">활용 및 문의 : <a href="mailto:info@aiclab2020.com" className="text-[--color-hogwarts-burgundy] hover:text-[--color-dark-navy] underline decoration-4">info@aiclab2020.com</a></p>
        </div>
        <p className="mt-12 font-cinzel text-sm opacity-50 tracking-[0.4em] text-[--color-hogwarts-burgundy]">"Mischief Managed."</p>
    </div>
  );
};
