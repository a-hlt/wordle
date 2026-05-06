/**
 * Branded type for a valid 5-letter word
 */
export type Word = string & { readonly _brand: 'Word' };

/**
 * Letter feedback states
 */
export type LetterFeedback = 'CORRECT' | 'MISPLACED' | 'ABSENT';

/**
 * Result of a single letter evaluation
 */
export interface LetterResult {
  letter: string;
  feedback: LetterFeedback;
}

/**
 * Result of a complete attempt
 */
export type AttemptResult = LetterResult[];

/**
 * Game states
 */
export type GameStatus = 'IN_PROGRESS' | 'WON' | 'LOST';

/**
 * Interface for the word dictionary
 */
export interface DictionaryService {
  isValidWord(word: string): Promise<boolean>;
  getRandomWord(): Promise<Word>;
  getAllWords(): Promise<string[]>;
}

/**
 * Domain errors
 */
export class InvalidWordError extends Error {
  constructor(word: string) {
    super(`"${word}" n'est pas un mot valide dans notre dictionnaire.`);
    this.name = 'InvalidWordError';
  }
}

export class GameAlreadyOverError extends Error {
  constructor() {
    super('La partie est déjà terminée.');
    this.name = 'GameAlreadyOverError';
  }
}

export class WrongLengthError extends Error {
  constructor(length: number) {
    super(`Le mot doit faire exactement 5 lettres. Reçu: ${length}.`);
    this.name = 'WrongLengthError';
  }
}
