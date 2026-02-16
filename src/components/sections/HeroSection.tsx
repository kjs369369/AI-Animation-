import React from 'react';

export const HeroSection: React.FC = () => {
  return (
    <div className="text-center mb-16">
      <h1 className="font-cinzel text-4xl md:text-6xl font-black mb-4 uppercase text-[--color-hogwarts-burgundy] tracking-widest">
        AI Animation Pipeline
      </h1>
      <p className="text-2xl md:text-3xl font-black text-red-950 mb-3 font-myeongjo">
        자동화 애니메이션 생성 마법 주문서
      </p>
      <div className="h-1.5 w-48 bg-yellow-700/80 mx-auto my-6 rounded-full"></div>
      <p className="italic text-gray-950 font-black text-lg">
        "스토리의 혼을 담아 영상을 살아나게 합니다."
      </p>
    </div>
  );
};
