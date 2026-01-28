import React, { useState } from 'react';
import { TOPICS, QUESTION_COUNTS } from './constants';
import { Topic, AppScreen, QuizConfig, QuizState } from './types';
import { generateQuestions } from './services/questionService';
import TopicSelector from './components/TopicSelector';
import QuizView from './components/QuizView';
import ResultView from './components/ResultView';
import { BrainCircuit, Loader2, RefreshCw } from 'lucide-react';

const App: React.FC = () => {
  const [screen, setScreen] = useState<AppScreen>('welcome');
  const [config, setConfig] = useState<QuizConfig>({ topic: null, questionCount: 5 });
  const [loadingError, setLoadingError] = useState<string | null>(null);
  const [quizState, setQuizState] = useState<QuizState>({
    questions: [],
    currentIndex: 0,
    score: 0,
    answers: [],
    isFinished: false
  });

  // Đã loại bỏ kiểm tra API Key vì chúng ta dùng ngân hàng câu hỏi nội bộ

  const handleStartQuiz = async () => {
    if (!config.topic) return;

    setScreen('loading');
    setLoadingError(null);

    try {
      // Truyền ID thay vì Name để lookup trong dictionary chính xác hơn
      const questions = await generateQuestions(config.topic.id, config.questionCount);
      
      if (questions.length === 0) {
          throw new Error("Không tìm thấy câu hỏi cho chủ đề này.");
      }

      setQuizState({
        questions,
        currentIndex: 0,
        score: 0,
        answers: [],
        isFinished: false
      });
      setScreen('quiz');
    } catch (error) {
      console.error(error);
      setLoadingError("Có lỗi khi tải bộ đề. Vui lòng thử lại.");
      setScreen('error');
    }
  };

  const handleAnswer = (qIndex: number, aIndex: number) => {
    const isCorrect = quizState.questions[qIndex].correctIndex === aIndex;
    setQuizState(prev => ({
      ...prev,
      score: isCorrect ? prev.score + 1 : prev.score,
      answers: [...prev.answers, aIndex]
    }));
  };

  const handleNextQuestion = () => {
    setQuizState(prev => ({
      ...prev,
      currentIndex: prev.currentIndex + 1
    }));
  };

  const handleFinishQuiz = () => {
    setQuizState(prev => ({ ...prev, isFinished: true }));
    setScreen('result');
  };

  const handleReset = () => {
    setScreen('welcome');
    setConfig({ topic: null, questionCount: 5 });
  };

  const handleRetryTopic = () => {
    handleStartQuiz();
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-indigo-100">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-20">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2" onClick={handleReset} role="button">
            <div className="bg-indigo-600 text-white p-2 rounded-lg">
                <BrainCircuit size={24} />
            </div>
            <div>
                <h1 className="font-extrabold text-xl leading-none text-slate-800">VioEdu Tutor</h1>
                <p className="text-xs text-slate-500 font-medium">Lớp 6 - GDPT 2018</p>
            </div>
          </div>
          {screen === 'quiz' && (
             <div className="text-sm font-bold text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full">
                {config.topic?.name}
             </div>
          )}
        </div>
      </header>

      {/* Main Content */}
      <main className="py-8 px-4">
        {screen === 'welcome' && (
          <div className="max-w-4xl mx-auto animate-fade-in">
             <div className="text-center mb-10">
                <h2 className="text-3xl font-extrabold text-slate-800 mb-3">
                  Chào mừng em đến với phòng luyện thi!
                </h2>
                <p className="text-slate-600 text-lg max-w-2xl mx-auto">
                  Chọn một chủ điểm Toán và số lượng câu hỏi để bắt đầu thử thách ngay bây giờ.
                </p>
             </div>

             {/* Config Section */}
             <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 mb-8 max-w-2xl mx-auto">
                <div className="mb-6">
                    <label className="block text-slate-700 font-bold mb-3 text-sm uppercase tracking-wide">
                        Số lượng câu hỏi
                    </label>
                    <div className="flex gap-4">
                        {QUESTION_COUNTS.map(cnt => (
                            <button
                                key={cnt}
                                onClick={() => setConfig(prev => ({...prev, questionCount: cnt}))}
                                className={`flex-1 py-3 rounded-xl font-bold transition-all ${
                                    config.questionCount === cnt 
                                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200' 
                                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                                }`}
                            >
                                {cnt} Câu
                            </button>
                        ))}
                    </div>
                </div>
                
                <div className="p-4 bg-yellow-50 rounded-xl border border-yellow-100 flex items-start gap-3">
                    <span className="text-2xl">🏆</span>
                    <div>
                        <p className="text-yellow-800 font-bold text-sm">Chế độ Ngân Hàng Câu Hỏi:</p>
                        <p className="text-yellow-800 text-sm">Hệ thống sẽ chọn ngẫu nhiên các câu hỏi từ kho dữ liệu có sẵn giúp em ôn tập nhanh chóng.</p>
                    </div>
                </div>
             </div>

             <div className="mb-4 text-center">
                 <h3 className="text-slate-700 font-bold text-sm uppercase tracking-wide mb-4">Chọn chủ điểm bên dưới</h3>
             </div>

             <TopicSelector 
                topics={TOPICS} 
                selectedTopic={config.topic}
                onSelect={(topic) => setConfig(prev => ({...prev, topic}))}
             />

             {/* Floating Start Button */}
             <div className={`fixed bottom-6 left-0 right-0 flex justify-center transition-transform duration-300 ${config.topic ? 'translate-y-0' : 'translate-y-24'}`}>
                <button
                    onClick={handleStartQuiz}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white text-xl font-bold py-4 px-12 rounded-full shadow-2xl shadow-indigo-300 flex items-center gap-3 transform hover:scale-105 transition-all"
                >
                    Bắt đầu luyện tập
                    <BrainCircuit size={24} />
                </button>
             </div>
             {/* Spacer for sticky button */}
             <div className="h-24"></div>
          </div>
        )}

        {screen === 'loading' && (
            <div className="flex flex-col items-center justify-center min-h-[60vh] animate-fade-in">
                <div className="relative">
                    <div className="absolute inset-0 bg-indigo-100 rounded-full animate-ping opacity-75"></div>
                    <div className="bg-white p-6 rounded-full shadow-xl relative z-10">
                        <Loader2 size={48} className="text-indigo-600 animate-spin" />
                    </div>
                </div>
                <h3 className="mt-8 text-2xl font-bold text-slate-800">Đang tạo đề thi...</h3>
                <p className="text-slate-500 mt-2">Đang trích xuất ngẫu nhiên từ ngân hàng câu hỏi {config.topic?.name}.</p>
            </div>
        )}

        {screen === 'error' && (
            <div className="flex flex-col items-center justify-center min-h-[50vh] text-center px-4">
                 <div className="bg-red-50 p-6 rounded-full mb-6">
                    <RefreshCw size={48} className="text-red-500" />
                 </div>
                 <h3 className="text-2xl font-bold text-slate-800 mb-2">Úi chà! Có chút trục trặc.</h3>
                 <p className="text-slate-600 mb-8 max-w-md">{loadingError || "Hệ thống đang bận, bạn thử lại chút nhé."}</p>
                 <button 
                    onClick={handleReset}
                    className="bg-slate-800 text-white px-8 py-3 rounded-xl font-bold hover:bg-slate-700 transition-colors"
                 >
                    Quay về trang chủ
                 </button>
            </div>
        )}

        {screen === 'quiz' && (
            <div className="animate-fade-in">
                <QuizView 
                    quizState={quizState}
                    onAnswer={handleAnswer}
                    onNext={handleNextQuestion}
                    onFinish={handleFinishQuiz}
                />
            </div>
        )}

        {screen === 'result' && (
            <div className="animate-fade-in">
                <ResultView 
                    quizState={quizState}
                    topic={config.topic}
                    onRetry={handleRetryTopic}
                    onHome={handleReset}
                />
            </div>
        )}
      </main>
    </div>
  );
};

export default App;