import type { LetterResult, Word } from './types';

/**
 * Calculates the feedback for a guess against a secret word.
 * Follows the "Multiple Letters" rule:
 * Extra occurrences of a letter in the guess are marked ABSENT if they exceed
 * the count of that letter in the secret word (minus any CORRECT or MISPLACED already assigned).
 */
export function calculateFeedback(secret: Word, guess: string): LetterResult[] {
  const secretChars = secret.toUpperCase().split('');
  const guessChars = guess.toUpperCase().split('');
  const results: LetterResult[] = guessChars.map((letter) => ({
    letter,
    feedback: 'ABSENT',
  }));

  // Track counts of letters in secret word to handle multiple occurrences
  const secretLetterCounts: Record<string, number> = {};
  for (const char of secretChars) {
    secretLetterCounts[char] = (secretLetterCounts[char] || 0) + 1;
  }

  // Pass 1: Identify CORRECT letters
  for (let i = 0; i < 5; i++) {
    if (guessChars[i] === secretChars[i]) {
      results[i].feedback = 'CORRECT';
      secretLetterCounts[guessChars[i]]--;
    }
  }

  // Pass 2: Identify MISPLACED letters
  for (let i = 0; i < 5; i++) {
    if (results[i].feedback !== 'CORRECT') {
      const letter = guessChars[i];
      if (secretLetterCounts[letter] > 0) {
        results[i].feedback = 'MISPLACED';
        secretLetterCounts[letter]--;
      }
    }
  }

  return results;
}
