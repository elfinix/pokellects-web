import React from 'react';
import { KEYBOARD_ROWS } from '../Hangmon.constants';
import { HANGMON_STYLES } from '../Hangmon.styles';

interface HangmonKeyboardProps {
  guessedLetters: Set<string>;
  requiredLettersSet: Set<string>;
  isLoading: boolean;
  onGuessLetter: (letter: string) => void;
}

export const HangmonKeyboard: React.FC<HangmonKeyboardProps> = ({
  guessedLetters,
  requiredLettersSet,
  isLoading,
  onGuessLetter,
}) => {
  return (
    <div className="p-2 sm:p-3 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/90 dark:border-slate-800 space-y-1.5 shadow-2xs">
      {KEYBOARD_ROWS.map((row, rowIdx) => (
        <div key={rowIdx} className="flex items-center justify-center gap-1 sm:gap-1.5">
          {row.map((letter) => {
            const isGuessed = guessedLetters.has(letter);
            const isCorrect = isGuessed && requiredLettersSet.has(letter);
            const isWrong = isGuessed && !requiredLettersSet.has(letter);
            const buttonClasses = isCorrect
              ? HANGMON_STYLES.keyCorrect
              : isWrong
                ? HANGMON_STYLES.keyWrong
                : HANGMON_STYLES.keyIdle;

            return (
              <button
                key={letter}
                type="button"
                disabled={isGuessed || isLoading}
                onClick={() => onGuessLetter(letter)}
                className={`w-7 h-9 sm:w-9 sm:h-10 rounded-xl border font-mono font-bold text-xs sm:text-sm flex items-center justify-center transition-all cursor-pointer active:scale-95 disabled:active:scale-100 ${buttonClasses}`}
              >
                {letter}
              </button>
            );
          })}
        </div>
      ))}
    </div>
  );
};

