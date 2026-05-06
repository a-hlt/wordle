import type { 
  AttemptResult, 
  DictionaryService, 
  GameStatus, 
  Word 
} from './types';
import { 
  GameAlreadyOverError, 
  InvalidWordError, 
  WrongLengthError 
} from './types';
import { calculateFeedback } from './feedback';

export class WordleGame {
  private secret: Word;
  private attempts: AttemptResult[] = [];
  private status: GameStatus = 'IN_PROGRESS';
  private maxAttempts: number = 6;
  private dictionary: DictionaryService;

  constructor(secret: Word, dictionary: DictionaryService) {
    this.secret = secret;
    this.dictionary = dictionary;
  }

  /**
   * Submits a guess to the game.
   * @throws {GameAlreadyOverError} if the game is already WON or LOST.
   * @throws {WrongLengthError} if the word is not 5 letters long.
   * @throws {InvalidWordError} if the word is not in the dictionary.
   */
  async submitGuess(guess: string): Promise<AttemptResult> {
    if (this.status !== 'IN_PROGRESS') {
      throw new GameAlreadyOverError();
    }

    const normalizedGuess = guess.trim().toUpperCase();

    if (normalizedGuess.length !== 5) {
      throw new WrongLengthError(normalizedGuess.length);
    }

    const isValid = await this.dictionary.isValidWord(normalizedGuess);
    if (!isValid) {
      throw new InvalidWordError(normalizedGuess);
    }

    const result = calculateFeedback(this.secret, normalizedGuess);
    this.attempts.push(result);

    // Update game status
    const isWin = result.every((r) => r.feedback === 'CORRECT');
    if (isWin) {
      this.status = 'WON';
    } else if (this.attempts.length >= this.maxAttempts) {
      this.status = 'LOST';
    }

    return result;
  }

  getSecret(): string {
    return this.secret;
  }

  getAttempts(): AttemptResult[] {
    return [...this.attempts];
  }

  getStatus(): GameStatus {
    return this.status;
  }

  getRemainingAttempts(): number {
    return this.maxAttempts - this.attempts.length;
  }
}
