import React, { useRef, useState } from 'react';
import { useWordle } from '../hooks/useWordle';
import { WordleGrid } from '../components/WordleGrid';

export const Home: React.FC = () => {
  const { game, currentGuess, attempts, status, errorMessage, dictionaryWords, initGame } = useWordle();
  const [showDictionary, setShowDictionary] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  if (!game) return <div className="loading">Chargement...</div>;

  return (
    <div className="app-container">
      <header>
        <h1>WORDLE</h1>
        <p className="subtitle">ÉDITION TEST UNITAIRE</p>
      </header>

      <button 
        className="dict-toggle-btn" 
        onClick={() => setShowDictionary(!showDictionary)}
      >
        {showDictionary ? 'Fermer Dico' : 'Dico'}
      </button>

      {showDictionary && (
        <div className="dictionary-overlay">
          <div className="dictionary-content">
            <h3>Dictionnaire ({dictionaryWords.length} mots)</h3>
            <div className="word-list">
              {dictionaryWords.sort().map(word => (
                <span key={word} className="word-item">{word}</span>
              ))}
            </div>
          </div>
        </div>
      )}

      <WordleGrid attempts={attempts} currentGuess={currentGuess} status={status} />

      {errorMessage && <div className="status-message error">{errorMessage}</div>}

      {status === 'WON' && (
        <div className="status-message won">
          Mot trouvé !
          <br />
          <button className="restart-btn" onClick={initGame}>Nouvelle Partie</button>
        </div>
      )}

      {status === 'LOST' && (
        <div className="status-message lost">
          Partie terminée. Le mot était {game.getSecret()}.
          <br />
          <button className="restart-btn" onClick={initGame}>Réessayer</button>
        </div>
      )}

      {status === 'IN_PROGRESS' && (
        <p className="instructions">Tapez un mot de 5 lettres et appuyez sur Entrée</p>
      )}

      <input 
        type="text" 
        className="hidden-input" 
        ref={inputRef} 
        autoFocus 
        onBlur={() => inputRef.current?.focus()}
      />
    </div>
  );
};
