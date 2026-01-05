export enum QuestionType {
  BOOLEAN = 'BOOLEAN',
  INPUT = 'INPUT',
  CHECKBOX = 'CHECKBOX',
}

export interface Question {
  id?: number;
  text: string;
  type: QuestionType;
  options?: string[];
  correctAnswer?: string;
}

export interface Quiz {
  id?: number;
  title: string;
  questions: Question[];
  createdAt?: string;
}

export interface QuizListItem {
  id: number;
  title: string;
  questionCount: number;
  createdAt: string;
}

export interface CreateQuizRequest {
  title: string;
  questions: Omit<Question, 'id'>[];
}