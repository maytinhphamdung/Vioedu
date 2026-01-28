export enum Difficulty {
  NB = "Nhận biết",
  TH = "Thông hiểu",
  VD = "Vận dụng"
}

export interface Question {
  id: string;
  text: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  difficulty: string;
}

export interface Topic {
  id: string;
  name: string;
  group: 'arithmetic' | 'geometry';
}

export type AppScreen = 'welcome' | 'loading' | 'quiz' | 'result' | 'error';

export interface QuizConfig {
  topic: Topic | null;
  questionCount: number;
}

export interface QuizState {
  questions: Question[];
  currentIndex: number;
  score: number;
  answers: number[]; // Store index of selected answers, -1 if skipped (though we force selection)
  isFinished: boolean;
}