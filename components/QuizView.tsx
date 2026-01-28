import React, { useState } from 'react';
import { Question, QuizState } from '../types';
import { Check, X, ArrowRight, BookOpen } from 'lucide-react';

interface QuizViewProps {
  quizState: QuizState;
  onAnswer: (questionIndex: number, answerIndex: number) => void;
  onNext: () => void;
  onFinish: () => void;
}

const QuizView: React.FC<QuizViewProps> = ({ quizState, onAnswer, onNext, onFinish }) => {
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  
  const currentQuestion = quizState.questions[quizState.currentIndex];
  const isLastQuestion = quizState.currentIndex === quizState.questions.length - 1;
  const hasAnswered = selectedOption !== null;

  const handleOptionClick = (index: number) => {
    if (hasAnswered) return;
    setSelectedOption(index);
    onAnswer(quizState.currentIndex, index);
  };

  const handleNextClick = () => {
    setSelectedOption(null);
    if (isLastQuestion) {
      onFinish();
    } else {
      onNext();
    }
  };

  const getDifficultyColor = (diff: string) => {
    switch(diff) {
      case 'Nhận biết': return 'bg-green-100 text-green-800 border-green-200';
      case 'Thông hiểu': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'Vận dụng': return 'bg-purple-100 text-purple-800 border-purple-200';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="max-w-3xl mx-auto w-full px-4 pb-20">
      {/* Progress Bar */}
      <div className="mb-6">
        <div className="flex justify-between text-sm text-slate-500 mb-2 font-semibold">
          <span>Câu hỏi {quizState.currentIndex + 1} / {quizState.questions.length}</span>
          <span>Điểm: {quizState.score}/{quizState.currentIndex + (hasAnswered ? 1 : 0)}</span>
        </div>
        <div className="h-2 w-full bg-slate-200 rounded-full overflow-hidden">
          <div 
            className="h-full bg-indigo-500 transition-all duration-300 ease-out"
            style={{ width: `${((quizState.currentIndex + (hasAnswered ? 1 : 0)) / quizState.questions.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Question Card */}
      <div className="bg-white rounded-2xl shadow-lg border border-slate-100 overflow-hidden mb-6">
        <div className="bg-slate-50 px-6 py-4 border-b border-slate-100 flex items-center justify-between">
            <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold">
                    {quizState.currentIndex + 1}
                </div>
                <span className={`text-xs px-3 py-1 rounded-full border font-medium ${getDifficultyColor(currentQuestion.difficulty)}`}>
                    {currentQuestion.difficulty}
                </span>
            </div>
            <BookOpen size={20} className="text-slate-300" />
        </div>
        
        <div className="p-6 md:p-8">
            <h2 className="text-xl md:text-2xl font-bold text-slate-800 leading-relaxed mb-6">
                {currentQuestion.text}
            </h2>

            <div className="grid gap-3">
                {currentQuestion.options.map((option, idx) => {
                    let btnClass = "border-slate-200 hover:bg-indigo-50 hover:border-indigo-300";
                    let icon = null;

                    if (hasAnswered) {
                        if (idx === currentQuestion.correctIndex) {
                            btnClass = "bg-green-50 border-green-500 ring-1 ring-green-500 text-green-900 font-medium";
                            icon = <Check size={20} className="text-green-600" />;
                        } else if (idx === selectedOption) {
                            btnClass = "bg-red-50 border-red-500 text-red-900";
                            icon = <X size={20} className="text-red-500" />;
                        } else {
                            btnClass = "opacity-50 border-slate-100 bg-slate-50";
                        }
                    } else if (selectedOption === idx) {
                         // selected state before reveal (instant reveal in this logic, but good for structure)
                    }

                    return (
                        <button
                            key={idx}
                            onClick={() => handleOptionClick(idx)}
                            disabled={hasAnswered}
                            className={`
                                relative w-full p-4 text-left rounded-xl border-2 transition-all duration-200 flex items-center justify-between group
                                ${btnClass}
                            `}
                        >
                            <span className="flex items-center">
                                <span className="w-6 h-6 rounded-full border flex items-center justify-center mr-3 text-sm font-bold bg-white text-slate-500 group-hover:border-indigo-400">
                                    {String.fromCharCode(65 + idx)}
                                </span>
                                <span className="text-base md:text-lg">{option}</span>
                            </span>
                            {icon}
                        </button>
                    );
                })}
            </div>
        </div>
      </div>

      {/* Explanation Section */}
      {hasAnswered && (
        <div className="animate-fade-in-up bg-blue-50 border border-blue-100 rounded-xl p-5 mb-24">
            <h3 className="text-blue-800 font-bold text-lg mb-2 flex items-center">
                <span className="mr-2">💡</span> Giải thích
            </h3>
            <p className="text-blue-900 leading-relaxed">
                {currentQuestion.explanation}
            </p>
        </div>
      )}

      {/* Sticky Bottom Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t border-slate-200 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)] z-10 flex justify-center">
        <button
            onClick={handleNextClick}
            disabled={!hasAnswered}
            className={`
                flex items-center gap-2 px-8 py-3 rounded-full font-bold text-lg shadow-lg transition-all transform
                ${!hasAnswered 
                    ? 'bg-slate-300 text-slate-500 cursor-not-allowed' 
                    : 'bg-indigo-600 text-white hover:bg-indigo-700 hover:scale-105 active:scale-95 shadow-indigo-200'
                }
            `}
        >
            {isLastQuestion ? "Hoàn thành" : "Câu tiếp theo"}
            <ArrowRight size={20} />
        </button>
      </div>
    </div>
  );
};

export default QuizView;