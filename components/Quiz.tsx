import React, { useState } from 'react';
import { ANSWER_OPTIONS, QUESTIONS_DATA, UI_TEXT } from '../constants';
import { CheckCircle, Info } from 'lucide-react';
import { Language } from '../types';

interface QuizProps {
  onComplete: (answers: Record<number, number>) => void;
  lang: Language;
}

const Quiz: React.FC<QuizProps> = ({ onComplete, lang }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [fade, setFade] = useState(false);

  const currentQuestion = QUESTIONS_DATA[currentIndex];
  const progress = ((currentIndex) / QUESTIONS_DATA.length) * 100;

  const handleAnswer = (value: number) => {
    setFade(true);
    
    // Slight delay for animation
    setTimeout(() => {
      const newAnswers = { ...answers, [currentQuestion.id]: value };
      setAnswers(newAnswers);

      if (currentIndex < QUESTIONS_DATA.length - 1) {
        setCurrentIndex(prev => prev + 1);
        setFade(false);
      } else {
        onComplete(newAnswers);
      }
    }, 250);
  };

  return (
    <div className="max-w-2xl mx-auto w-full p-4 sm:p-6">
      <div className="mb-8">
        <div className="flex justify-between text-sm font-medium text-tcm-600 mb-2">
          <span>{UI_TEXT.questionProgress[lang]} {currentIndex + 1} {UI_TEXT.of[lang]} {QUESTIONS_DATA.length}</span>
          <span>{Math.round(progress)}%</span>
        </div>
        <div className="w-full bg-tcm-200 rounded-full h-2.5">
          <div 
            className="bg-primary h-2.5 rounded-full transition-all duration-300 ease-out" 
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>

      <div className={`transition-opacity duration-300 ${fade ? 'opacity-0' : 'opacity-100'}`}>
        <div className="bg-white rounded-2xl shadow-sm border border-tcm-200 p-6 sm:p-8 min-h-[300px] flex flex-col justify-center items-center text-center">
          <h2 className="text-xl sm:text-2xl font-serif text-tcm-900 mb-4 leading-relaxed">
            {currentQuestion.text[lang]}
          </h2>

          {currentQuestion.explanation && (
            <div className="mb-8 bg-tcm-50 text-tcm-600 px-4 py-3 rounded-lg text-sm flex flex-col sm:flex-row items-center gap-2 max-w-lg">
              <Info className="w-4 h-4 shrink-0 text-tcm-400 mb-1 sm:mb-0" />
              <span className="text-center sm:text-left leading-relaxed">{currentQuestion.explanation[lang]}</span>
            </div>
          )}
          
          <div className="grid grid-cols-1 sm:grid-cols-5 gap-3 w-full">
            {ANSWER_OPTIONS.map((option) => (
              <button
                key={option.value}
                onClick={() => handleAnswer(option.value)}
                className="flex sm:flex-col items-center justify-between sm:justify-center p-3 sm:p-4 rounded-xl border border-tcm-200 hover:border-primary hover:bg-tcm-50 transition-all active:scale-95 group"
              >
                <div className={`w-8 h-8 rounded-full border-2 sm:mb-2 flex items-center justify-center text-sm font-bold transition-colors shrink-0
                  ${option.value === 1 ? 'border-gray-300 text-gray-400 group-hover:border-primary group-hover:text-primary' : ''}
                  ${option.value === 5 ? 'border-primary text-primary' : ''}
                  ${valueInRange(option.value) ? 'border-tcm-400 text-tcm-600' : ''}
                `}>
                  {option.value}
                </div>
                <span className="text-sm text-tcm-600 font-medium">{option.label[lang]}</span>
                {/* Mobile spacer to balance justify-between */}
                <div className="w-8 sm:hidden"></div> 
              </button>
            ))}
          </div>
        </div>
        
        <div className="mt-6 flex justify-center text-tcm-500 text-sm flex items-center gap-2">
          <CheckCircle size={16} />
          <span>{UI_TEXT.answerHonest[lang]}</span>
        </div>
      </div>
    </div>
  );
};

function valueInRange(val: number) {
  return val > 1 && val < 5;
}

export default Quiz;