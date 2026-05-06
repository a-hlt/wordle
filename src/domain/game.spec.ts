import { describe, it, expect, beforeEach, vi } from 'vitest';
import { WordleGame } from './game';
import type { DictionaryService, Word } from './types';
import { InvalidWordError, GameAlreadyOverError, WrongLengthError } from './types';

describe('WordleGame', () => {
  let mockDictionary: DictionaryService;
  const secret = 'WORLD' as Word;

  beforeEach(() => {
    mockDictionary = {
      isValidWord: vi.fn().mockResolvedValue(true),
      getRandomWord: vi.fn().mockResolvedValue('WORLD' as Word),
      getAllWords: vi.fn().mockResolvedValue(['WORLD']),
    };
  });

  describe('Given an in-progress game', () => {
    it('When the player guesses the correct word, Then the game status should be WON', async () => {
      const game = new WordleGame(secret, mockDictionary);
      
      const result = await game.submitGuess('WORLD');
      
      expect(game.getStatus()).toBe('WON');
      expect(result.every(r => r.feedback === 'CORRECT')).toBe(true);
    });

    it('When the player guesses a word not in the dictionary, Then it should throw InvalidWordError', async () => {
      mockDictionary.isValidWord = vi.fn().mockResolvedValue(false);
      const game = new WordleGame(secret, mockDictionary);

      await expect(game.submitGuess('ABCDE')).rejects.toThrow(InvalidWordError);
    });

    it('When the player submits a word with wrong length, Then it should throw WrongLengthError', async () => {
      const game = new WordleGame(secret, mockDictionary);
      await expect(game.submitGuess('LONGWORD')).rejects.toThrow(WrongLengthError);
    });

    it('When the player fails 6 times, Then the game status should be LOST', async () => {
      const game = new WordleGame(secret, mockDictionary);
      
      for (let i = 0; i < 5; i++) {
        await game.submitGuess('WRONG');
      }
      
      expect(game.getStatus()).toBe('IN_PROGRESS');
      
      await game.submitGuess('FINAL');
      expect(game.getStatus()).toBe('LOST');
    });
  });

  describe('Given a finished game', () => {
    it('When the player tries to submit another guess, Then it should throw GameAlreadyOverError', async () => {
      const game = new WordleGame(secret, mockDictionary);
      await game.submitGuess('WORLD'); // Win the game
      
      await expect(game.submitGuess('OTHER')).rejects.toThrow(GameAlreadyOverError);
    });
  });
});
