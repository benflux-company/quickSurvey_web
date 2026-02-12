// types/index.ts

export type QuestionType = 'TEXT' | 'MULTIPLE_CHOICE' | 'CHECKBOX';

export interface QuestionOption {
  id: string;
  text: string;
}

export interface Question {
  id: string;
  type: QuestionType;
  title: string;
  description?: string;
  isRequired: boolean;
  options?: QuestionOption[]; 
}

export interface Survey {
  id: string;
  title: string;
  description: string;
  createdAt: string;
  updatedAt: string;
  userId: string;    
  questions: Question[];
  _count?: {
    responses: number; 
  };
}

export interface User {
  id: string;
  name: string;
  email: string;
  image?: string;
}