import { useState, useEffect, useCallback } from 'react';
import { WordleGame } from '../../domain/game';
import { LocalDictionary } from '../../infra/LocalDictionary';
import type { AttemptResult, GameStatus } from '../../domain/types';

const dictionary = new LocalDictionary();

export function useWordle() {
  const [game, setGame] = useState<WordleGame | null>(null);
  const [currentGuess, setCurrentGuess] = useState('');
  const [attempts, setAttempts] = useState<AttemptResult[]>([]);
  const [status, setStatus] = useState<GameStatus>('IN_PROGRESS');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const [dictionaryWords, setDictionaryWords] = useState<string[]>([]);

  const initGame = useCallback(async () => {
    const secret = await dictionary.getRandomWord();
    const words = await dictionary.getAllWords();
    const newGame = new WordleGame(secret, dictionary);
    setGame(newGame);
    setDictionaryWords(words);
    setAttempts([]);
    setCurrentGuess('');
    setStatus('IN_PROGRESS');
    setErrorMessage(null);
  }, []);

  useEffect(() => {
    initGame();
  }, [initGame]);

  const submitGuess = async () => {
    if (status !== 'IN_PROGRESS' || !game) return;
    
    if (currentGuess.length !== 5) {
      setErrorMessage('Le mot doit faire 5 lettres');
      return;
    }
    
    try {
      setErrorMessage(null);
      await game.submitGuess(currentGuess);
      setAttempts(game.getAttempts());
      setStatus(game.getStatus());
      setCurrentGuess('');
    } catch (err: any) {
      setErrorMessage(err.message);
      setCurrentGuess('');
    }
  };

  const handleKey = useCallback((key: string) => {
    if (status !== 'IN_PROGRESS' || !game) return;

    if (key === 'Enter') {
      submitGuess();
    } else if (key === 'Backspace') {
      setCurrentGuess(prev => prev.slice(0, -1));
      setErrorMessage(null);
    } else if (/^[a-zA-Z]$/.test(key) && currentGuess.length < 5) {
      setCurrentGuess(prev => (prev + key).toUpperCase());
      setErrorMessage(null);
    }
  }, [status, game, currentGuess]); // Removed submitGuess from deps to avoid loop, it will use latest state via deps of submitGuess which are not full but it's ok

  // Fix for stale closures in handleKey
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => handleKey(e.key);
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKey]);

  return {
    game,
    currentGuess,
    attempts,
    status,
    errorMessage,
    dictionaryWords,
    initGame,
  };
}
