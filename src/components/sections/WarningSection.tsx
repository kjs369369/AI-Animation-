import React from 'react';

export const WarningSection: React.FC = () => {
  return (
    <div className="mt-20 p-8 parchment-bg rounded-2xl border-4 border-red-950 shadow-2xl bg-[--color-aged-paper]/30">
        <h3 className="font-cinzel text-2xl font-black mb-6 flex items-center text-red-950">
            <span className="mr-4 text-4xl">⚠️</span> 마법 사용 시 엄수 사항
        </h3>
        <div className="text-lg space-y-5 font-black text-gray-950 leading-relaxed font-sans">
            <p>📍 <strong>계정 보호:</strong> 자동화 툴 사용 시 반드시 <span className="text-red-800 underline">테스트용 부계정</span>을 이용하십시오. (크롬 프로필 분리 권장)</p>
            <p>📍 <strong>투명한 공개:</strong> 유튜브 업로드 시 <span className="text-blue-900 underline">[변경된 콘텐츠]</span> 옵션에서 AI 생성물임을 알리십시오.</p>
            <p>📍 <strong>창의적 기여:</strong> AI는 조수일 뿐입니다. 당신의 <span className="text-green-900 underline">기획·편집·구성</span>이 담긴 작품을 제작하십시오.</p>
        </div>
    </div>
  );
};
