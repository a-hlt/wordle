import { describe, it, expect } from 'vitest';
import { calculateFeedback } from './feedback';
import type { Word } from './types';

describe('calculateFeedback', () => {
  const secret = 'LIVRE' as Word;

  it('should return CORRECT for all letters if the guess is the secret word', () => {
    const results = calculateFeedback(secret, 'LIVRE');
    results.forEach(r => expect(r.feedback).toBe('CORRECT'));
  });

  it('should return ABSENT for all letters if none match', () => {
    const results = calculateFeedback(secret, 'PATHS');
    results.forEach(r => expect(r.feedback).toBe('ABSENT'));
  });

  it('should identify MISPLACED letters', () => {
    const results = calculateFeedback(secret, 'VIRIL');
    // V is at index 2 in LIVRE, at index 0 in VIRIL -> MISPLACED
    expect(results[0].feedback).toBe('MISPLACED');
    // I is at index 1 in LIVRE, at index 1 in VIRIL -> CORRECT
    expect(results[1].feedback).toBe('CORRECT');
    // R is at index 3 in LIVRE, at index 2 in VIRIL -> MISPLACED
    expect(results[2].feedback).toBe('MISPLACED');
  });

  it('should handle the "Multiple Letters" rule correctly (Example from PDF)', () => {
    // Example: Secret = LIVRE, Proposition = RAMER
    const results = calculateFeedback(secret, 'RAMER');

    // R at pos 1 (index 0) -> MISPLACED (one R exists in secret)
    expect(results[0].letter).toBe('R');
    expect(results[0].feedback).toBe('MISPLACED');

    // A at pos 2 -> ABSENT
    expect(results[1].letter).toBe('A');
    expect(results[1].feedback).toBe('ABSENT');

    // M at pos 3 -> ABSENT
    expect(results[2].letter).toBe('M');
    expect(results[2].feedback).toBe('ABSENT');

    // E at pos 4 -> MISPLACED (exists in secret at index 4)
    expect(results[3].letter).toBe('E');
    expect(results[3].feedback).toBe('MISPLACED');

    // R at pos 5 -> ABSENT (only one R in LIVRE, already consumed by index 0)
    expect(results[4].letter).toBe('R');
    expect(results[4].feedback).toBe('ABSENT');
  });

  it('should prioritize CORRECT over MISPLACED in multiple letters', () => {
    const secretWithDouble = 'ROBOT' as Word;
    // Guess: BOOTS
    const results = calculateFeedback(secretWithDouble, 'BOOTS');

    // B at 0: MISPLACED
    expect(results[0].feedback).toBe('MISPLACED');
    // O at 1: MISPLACED (one O is at 3 in Robot, but let's see)
    // Actually, Pass 1: results[2] (O) matches ROBOT[2] (B) -> No.
    // Wait, ROBOT has O at index 1 and 3.
    // BOOTS has O at index 1 and 2.
    // Pass 1 (CORRECT): ROBOT[1] is O, BOOTS[1] is O. Match! -> index 1 is CORRECT.
    // Pass 2 (MISPLACED): BOOTS[2] is O. ROBOT has another O at index 3. Match! -> index 2 is MISPLACED.
    
    expect(results[1].letter).toBe('O');
    expect(results[1].feedback).toBe('CORRECT');
    
    expect(results[2].letter).toBe('O');
    expect(results[2].feedback).toBe('MISPLACED');
  });
});
