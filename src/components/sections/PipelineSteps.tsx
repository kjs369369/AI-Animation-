import React, { useState } from 'react';
import { pipelineSteps } from '../../data/pipeline';
import { StepAccordion } from '../ui/StepAccordion';
import { PromptBox } from '../ui/PromptBox';

interface PipelineStepsProps {
  onCopySuccess: () => void;
}

export const PipelineSteps: React.FC<PipelineStepsProps> = ({ onCopySuccess }) => {
  const [openStepId, setOpenStepId] = useState<string | null>(null);

  const handleToggle = (id: string) => {
    setOpenStepId(openStepId === id ? null : id);
  };

  return (
    <div className="space-y-10 mb-20">
      {/* Flow Steps Indicator (Optional: could be a separate component, keeping it simple here or adding later) */}
      <div className="mb-14 bg-black/5 p-6 rounded-2xl border-2 border-dashed border-red-950/30">
        <div className="grid grid-cols-3 md:grid-cols-5 gap-2 text-center text-xs md:text-sm font-black text-gray-900">
             {/* Simple static indicators for now, replicating styling */}
             <div className="flex flex-col items-center"><span className="w-8 h-8 rounded-full bg-blue-900 text-white flex items-center justify-center mb-1">0</span> 주제추천</div>
             <div className="flex flex-col items-center"><span className="w-8 h-8 rounded-full bg-red-800 text-white flex items-center justify-center mb-1">1</span> 대본생성</div>
             <div className="flex flex-col items-center"><span className="w-8 h-8 rounded-full bg-green-800 text-white flex items-center justify-center mb-1">2</span> 캐릭터</div>
             <div className="flex flex-col items-center"><span className="w-8 h-8 rounded-full bg-blue-700 text-white flex items-center justify-center mb-1">3</span> 장면생성</div>
             <div className="flex flex-col items-center"><span className="w-8 h-8 rounded-full bg-yellow-600 text-white flex items-center justify-center mb-1 animate-pulse">4</span> 행동묘사</div>
        </div>
      </div>

      {pipelineSteps.map((step) => (
        <StepAccordion
          key={step.id}
          id={step.id}
          stepNumber={step.stepNumber}
          title={step.title}
          colorTheme={step.colorTheme}
          isOpen={openStepId === step.id}
          onToggle={() => handleToggle(step.id)}
        >
          {step.promptDescription && (
             <div className="mb-5 text-gray-950 font-black text-lg whitespace-pre-line">
                {step.promptDescription}
             </div>
          )}
          <PromptBox 
            content={step.promptTemplate} 
            onCopy={onCopySuccess} 
            colorTheme={step.colorTheme}
          />
        </StepAccordion>
      ))}
    </div>
  );
};
