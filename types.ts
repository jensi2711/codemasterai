export interface User {
  id: string;
  name: string;
  email: string;
  xp: number;
  streak: number;
}

export interface Question {
  id: string;
  text: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface QuizResult {
  id: string;
  date: string;
  language: string;
  difficulty: string;
  score: number;
  totalQuestions: number;
}

export enum Difficulty {
  Beginner = 'Beginner',
  Intermediate = 'Intermediate',
  Advanced = 'Advanced'
}

export enum ProgrammingLanguage {
  Python = 'Python',
  JavaScript = 'JavaScript',
  Java = 'Java',
  CPP = 'C++',
  Go = 'Go',
  Rust = 'Rust',
  TypeScript = 'TypeScript',
  CSharp = 'C#',
  PHP = 'PHP',
  Swift = 'Swift',
  Kotlin = 'Kotlin',
  Ruby = 'Ruby',
  SQL = 'SQL',
  HTMLCSS = 'HTML/CSS'
}

export interface QuizConfig {
  language: ProgrammingLanguage;
  difficulty: Difficulty;
}