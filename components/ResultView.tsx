import React from 'react';
import { QuizState, Topic } from '../types';
import { Trophy, RotateCcw, Home, Star, AlertTriangle } from 'lucide-react';

interface ResultViewProps {
  quizState: QuizState;
  topic: Topic | null;
  onRetry: () => void;
  onHome: () => void;
}

const ResultView: React.FC<ResultViewProps> = ({ quizState, topic, onRetry, onHome }) => {
  const percentage = Math.round((quizState.score / quizState.questions.length) * 100);
  
  let message = "";
  let subMessage = "";
  let icon = null;
  let color = "";

  if (percentage === 100) {
    message = "Tuyệt vời!";
    subMessage = "Bạn đã nắm rất vững kiến thức này. Sẵn sàng cho Đấu trường rồi!";
    icon = <Trophy size={64} className="text-yellow-500" />;
    color = "text-yellow-600";
  } else if (percentage >= 80) {
    message = "Rất tốt!";
    subMessage = "Bạn làm bài rất chắc chắn. Cố gắng thêm chút nữa để đạt điểm tối đa nhé.";
    icon = <Star size={64} className="text-blue-500" />;
    color = "text-blue-600";
  } else if (percentage >= 50) {
    message = "Khá tốt";
    subMessage = "Bạn đã hiểu bài nhưng vẫn còn nhầm lẫn một số chỗ. Hãy xem lại phần giải thích nhé.";
    icon = <Star size={64} className="text-indigo-400" />;
    color = "text-indigo-600";
  } else {
    message = "Cần cố gắng hơn";
    subMessage = "Có vẻ phần kiến thức này hơi khó với bạn. Hãy ôn lại lý thuyết và thử lại nhé!";
    icon = <AlertTriangle size={64} className="text-orange-500" />;
    color = "text-orange-600";
  }

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded-3xl shadow-xl border border-slate-100 text-center mt-8">
      <div className="mb-6 flex justify-center">
        <div className={`p-6 rounded-full bg-slate-50 ${color.replace('text-', 'ring-').replace('600', '100')} ring-8`}>
            {icon}
        </div>
      </div>

      <h1 className={`text-4xl font-extrabold mb-2 ${color}`}>{message}</h1>
      <p className="text-slate-600 text-lg mb-8 px-4">{subMessage}</p>

      <div className="grid grid-cols-2 gap-4 mb-8">
        <div className="bg-indigo-50 p-4 rounded-2xl">
            <div className="text-slate-500 text-sm font-semibold uppercase tracking-wider mb-1">Tổng điểm</div>
            <div className="text-3xl font-bold text-indigo-700">{quizState.score} / {quizState.questions.length}</div>
        </div>
        <div className="bg-emerald-50 p-4 rounded-2xl">
            <div className="text-slate-500 text-sm font-semibold uppercase tracking-wider mb-1">Tỷ lệ đúng</div>
            <div className="text-3xl font-bold text-emerald-700">{percentage}%</div>
        </div>
      </div>

      <div className="bg-slate-50 rounded-xl p-5 mb-8 text-left">
        <h3 className="font-bold text-slate-700 mb-2">Chủ điểm vừa ôn:</h3>
        <p className="text-indigo-600 font-medium text-lg">{topic?.name}</p>
      </div>

      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <button
            onClick={onRetry}
            className="flex items-center justify-center gap-2 px-8 py-3 bg-indigo-600 text-white rounded-xl font-bold shadow-lg shadow-indigo-200 hover:bg-indigo-700 hover:-translate-y-1 transition-all"
        >
            <RotateCcw size={20} />
            Làm lại chủ đề này
        </button>
        <button
            onClick={onHome}
            className="flex items-center justify-center gap-2 px-8 py-3 bg-white text-slate-600 border-2 border-slate-200 rounded-xl font-bold hover:bg-slate-50 hover:border-slate-300 transition-all"
        >
            <Home size={20} />
            Chọn chủ đề khác
        </button>
      </div>
    </div>
  );
};

export default ResultView;