import React from 'react';

export const PortkeyTools: React.FC = () => {
  return (
    <div className="mt-16">
        <h3 className="font-cinzel text-center text-2xl font-black mb-10 font-myeongjo text-red-950">마법 포트키 (Magic Portkeys)</h3>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10 text-center">
            {/* Gemini */}
            <a href="https://gemini.google.com/app" target="_blank" className="portkey-card p-6 rounded-2xl bg-white/50 border-2 border-[rgba(116,0,1,0.15)] hover:bg-white/90 hover:border-[--color-hogwarts-burgundy] hover:-translate-y-1 hover:shadow-lg transition-all duration-300 block group">
                <span className="text-4xl block mb-3 group-hover:scale-110 transition-transform">✨</span>
                <p className="font-black text-red-950 text-lg uppercase font-cinzel">Gemini</p>
                <p className="text-xs text-gray-800 font-bold">아이디어 및 대본 생성</p>
            </a>
            {/* Whisk */}
            <a href="https://labs.google/fx/tools/whisk" target="_blank" className="portkey-card p-6 rounded-2xl bg-white/50 border-2 border-[rgba(116,0,1,0.15)] hover:bg-white/90 hover:border-[--color-hogwarts-burgundy] hover:-translate-y-1 hover:shadow-lg transition-all duration-300 block group">
                <span className="text-4xl block mb-3 group-hover:scale-110 transition-transform">🖼️</span>
                <p className="font-black text-red-950 text-lg uppercase font-cinzel">Whisk</p>
                <p className="text-xs text-gray-800 font-bold">이미지 무료 생성</p>
            </a>
            {/* Grok */}
            <a href="https://grok.com/" target="_blank" className="portkey-card p-6 rounded-2xl bg-white/50 border-2 border-[rgba(116,0,1,0.15)] hover:bg-white/90 hover:border-[--color-hogwarts-burgundy] hover:-translate-y-1 hover:shadow-lg transition-all duration-300 block group">
                <span className="text-4xl block mb-3 group-hover:scale-110 transition-transform">📽️</span>
                <p className="font-black text-red-950 text-lg uppercase font-cinzel">Grok</p>
                <p className="text-xs text-gray-800 font-bold">동영상 무료 생성</p>
            </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Auto Whisk */}
            <a href="https://chromewebstore.google.com/detail/auto-whisk-automator-for/gedfnhdibkfgacmkbjgpfjihacalnlpn" target="_blank" className="portkey-card p-6 rounded-2xl flex items-center group bg-white/50 border-2 border-[rgba(116,0,1,0.15)] hover:bg-white/90 hover:border-[--color-hogwarts-burgundy] hover:-translate-y-1 hover:shadow-lg transition-all duration-300">
                <span className="text-3xl mr-4 group-hover:scale-125 transition-transform">⚙️</span>
                <div>
                    <p className="font-black text-red-950 text-lg font-sans">Auto Whisk 다운로드</p>
                    <p className="text-xs text-gray-800 font-bold italic">이미지 자동화 확장 프로그램</p>
                </div>
            </a>
            {/* Auto Grok */}
            <a href="https://chromewebstore.google.com/detail/grok-automation-auto-grok/kpeloeongamilgpjaibcdmldenfmdngp" target="_blank" className="portkey-card p-6 rounded-2xl flex items-center group bg-white/50 border-2 border-[rgba(116,0,1,0.15)] hover:bg-white/90 hover:border-[--color-hogwarts-burgundy] hover:-translate-y-1 hover:shadow-lg transition-all duration-300">
                <span className="text-3xl mr-4 group-hover:scale-125 transition-transform">⚡</span>
                <div>
                    <p className="font-black text-red-950 text-lg font-sans">Auto Grok 다운로드</p>
                    <p className="text-xs text-gray-800 font-bold italic">동영상 자동화 확장 프로그램</p>
                </div>
            </a>
        </div>
    </div>
  );
};
