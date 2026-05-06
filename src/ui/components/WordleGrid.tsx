import React from 'react';
import type { AttemptResult } from '../../domain/types';

interface WordleGridProps {
  attempts: AttemptResult[];
  currentGuess: string;
  status: string;
}

export const WordleGrid: React.FC<WordleGridProps> = ({ attempts, currentGuess, status }) => {
  const renderCell = (letter: string, feedback?: string, isActive?: boolean, key?: string) => {
    const className = `cell ${feedback?.toLowerCase() || ''} ${isActive ? 'active' : ''}`;
    return (
      <div key={key || Math.random().toString()} className={className}>
        {letter}
      </div>
    );
  };

  const renderRow = (attemptIndex: number) => {
    const attempt = attempts[attemptIndex];
    const isCurrentRow = attemptIndex === attempts.length && status === 'IN_PROGRESS';
    
    return (
      <div className="row" key={`row-${attemptIndex}`}>
        {[0, 1, 2, 3, 4].map(i => {
          if (attempt) {
            return renderCell(attempt[i].letter, attempt[i].feedback, false, `cell-${attemptIndex}-${i}`);
          }
          if (isCurrentRow) {
            return renderCell(currentGuess[i] || '', undefined, i === currentGuess.length, `cell-${attemptIndex}-${i}`);
          }
          return renderCell('', undefined, false, `cell-${attemptIndex}-${i}`);
        })}
      </div>
    );
  };

  return (
    <div className="grid">
      {[0, 1, 2, 3, 4, 5].map(i => renderRow(i))}
    </div>
  );
};
