import { Question, Difficulty, GrammarPoint } from '../types';

export const questions: Question[] = [
  {
    id: '1',
    sentence: "I ______ a student.",
    options: [
      { id: 'a', text: 'am' },
      { id: 'b', text: 'is' },
      { id: 'c', text: 'are' },
      { id: 'd', text: 'be' }
    ],
    correctAnswerId: 'a',
    difficulty: Difficulty.Beginner,
    category: GrammarPoint.VerbBe,
    explanation: {
      rule: "当主语是 I（我）时，be 动词要用 am。",
      example: "I am a boy.",
      commonMistake: "误用 I is 或 I are。",
      reviewLink: "https://www.bing.com/search?q=小学英语+be动词用法"
    }
  },
  {
    id: '2',
    sentence: "This is ______ apple.",
    options: [
      { id: 'a', text: 'a' },
      { id: 'b', text: 'an' },
      { id: 'c', text: 'the' },
      { id: 'd', text: '/' }
    ],
    correctAnswerId: 'b',
    difficulty: Difficulty.Beginner,
    category: GrammarPoint.Articles,
    explanation: {
      rule: "apple 的第一个音素是元音，所以要用 an。",
      example: "An orange, an egg.",
      commonMistake: "在元音开头的单词前误用 a。",
      reviewLink: "https://www.bing.com/search?q=小学英语+a+an+用法"
    }
  },
  {
    id: '3',
    sentence: "The book is ______ the desk.",
    options: [
      { id: 'a', text: 'in' },
      { id: 'b', text: 'on' },
      { id: 'c', text: 'under' },
      { id: 'd', text: 'at' }
    ],
    correctAnswerId: 'b',
    difficulty: Difficulty.Beginner,
    category: GrammarPoint.Preposition,
    explanation: {
      rule: "on 表示“在……上面”。书通常放在桌子上面。",
      example: "The cat is on the chair.",
      commonMistake: "混淆 in（在里面）和 on（在上面）。",
      reviewLink: "https://www.bing.com/search?q=小学英语+方位介词"
    }
  },
  {
    id: '4',
    sentence: "How many ______ can you see?",
    options: [
      { id: 'a', text: 'bird' },
      { id: 'b', text: 'birds' },
      { id: 'c', text: 'birdes' },
      { id: 'd', text: 'bird' }
    ],
    correctAnswerId: 'b',
    difficulty: Difficulty.Intermediate,
    category: GrammarPoint.Plural,
    explanation: {
      rule: "How many 后面要跟名词的复数形式。bird 的复数是 birds。",
      example: "How many apples do you have?",
      commonMistake: "How many 后面误用单数名词。",
      reviewLink: "https://www.bing.com/search?q=小学英语+名词复数"
    }
  },
  {
    id: '5',
    sentence: "______ name is Lily. She is my friend.",
    options: [
      { id: 'a', text: 'She' },
      { id: 'b', text: 'Her' },
      { id: 'c', text: 'His' },
      { id: 'd', text: 'He' }
    ],
    correctAnswerId: 'b',
    difficulty: Difficulty.Intermediate,
    category: GrammarPoint.Pronoun,
    explanation: {
      rule: "这里需要形容词性物主代词。Lily 是女孩，所以用 her（她的）。",
      example: "Her bag is red.",
      commonMistake: "混淆 she（她）和 her（她的）。",
      reviewLink: "https://www.bing.com/search?q=小学英语+物主代词"
    }
  },
  {
    id: '6',
    sentence: "The elephant is very ______.",
    options: [
      { id: 'a', text: 'small' },
      { id: 'b', text: 'big' },
      { id: 'c', text: 'thin' },
      { id: 'd', text: 'short' }
    ],
    correctAnswerId: 'b',
    difficulty: Difficulty.Beginner,
    category: GrammarPoint.Adjective,
    explanation: {
      rule: "大象的特点是“大”，所以选择 big。",
      example: "An elephant is big, a mouse is small.",
      commonMistake: "词义辨析错误。",
      reviewLink: "https://www.bing.com/search?q=小学英语+形容词反义词"
    }
  }
];
