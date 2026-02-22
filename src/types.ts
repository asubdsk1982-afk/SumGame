export enum Difficulty {
  Beginner = '初级',
  Intermediate = '中级',
  Advanced = '高级'
}

export enum GrammarPoint {
  Pronoun = '人称代词',
  Preposition = '常用介词',
  VerbBe = 'Be动词',
  Plural = '名词复数',
  Adjective = '形容词',
  Articles = '冠词'
}

export interface Option {
  id: string;
  text: string;
}

export interface Question {
  id: string;
  sentence: string; // Use [blank] to represent the gap
  options: Option[];
  correctAnswerId: string;
  difficulty: Difficulty;
  category: GrammarPoint;
  explanation: {
    rule: string;
    example: string;
    commonMistake: string;
    reviewLink?: string;
  };
}

export interface UserAnswer {
  questionId: string;
  selectedOptionId: string;
  isCorrect: boolean;
}
