export interface StudySection {
  id: number;
  title: string;
  subtitle: string;
  keyConcepts: string[];
  vocabulary: { term: string; definition: string }[];
  keyNumbers?: { value: string; label: string }[];
  keyQuote?: string;
  counterIntuitive?: string;
  questionsToPonder: string[];
}

export type QuestionType = 'multiple-choice' | 'true-false' | 'fill-in-the-blank' | 'short-answer';

export interface QuizQuestion {
  id: number;
  type: QuestionType;
  text: string;
  options?: string[]; // Used for multiple choice and true-false
  correctAnswer: string; // The exact correct option (A, B, C, D) or 'True'/'False' or expected keyword/text
  explanation: string;
}

export interface CaseStudy {
  scenario: string;
  subQuestions: {
    id: string;
    question: string;
    sampleAnswer: string;
    points: string[];
  }[];
}

export interface MatchingItem {
  id: number;
  term: string;
  definition: string;
}

export interface UserNote {
  sectionId: number;
  content: string;
  updatedAt: string;
}

export interface QuizAttempt {
  id: string;
  timestamp: string;
  score: number;
  totalQuestions: number;
  answers: { [questionId: number]: string };
  caseStudyAnswers: { [subQuestionId: string]: string };
  matchingScores: { [termId: number]: boolean };
}

export interface UserProgress {
  completedSections: number[]; // section IDs
  flashcardStatus: { [term: string]: 'unstudied' | 'learning' | 'mastered' };
  notes: UserNote[];
  quizAttempts: QuizAttempt[];
  studyStreak: number;
  lastStudyDate: string; // YYYY-MM-DD
  studyHistory?: string[]; // Array of YYYY-MM-DD strings of study dates
}
