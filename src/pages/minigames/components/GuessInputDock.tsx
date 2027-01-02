import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Crosshair, SkipForward, X, XCircle } from 'lucide-react';
import { MINIGAMES_COPY } from '../Minigames.constants';

interface GuessInputDockProps {
  query: string;
  onQueryChange: (val: string) => void;
  onClearQuery: () => void;
  onSubmit: (e: React.FormEvent) => void;
  onSkip: () => void;
  isDisabled: boolean;
  hasError: boolean;
  incorrectAttempts: string[];
  maxAttemptsShown?: number;
  placeholder: string;
  focusBorderClass: string;
  submitButtonClass: string;
  errorText: string;
  idleText: string;
  skipTitle?: string;
  inputRef: React.RefObject<HTMLInputElement | null>;
}

export const GuessInputDock: React.FC<GuessInputDockProps> = ({
  query,
  onQueryChange,
  onClearQuery,
  onSubmit,
  onSkip,
  isDisabled,
  hasError,
  incorrectAttempts,
  maxAttemptsShown = 3,
  placeholder,
  focusBorderClass,
  submitButtonClass,
  errorText,
  idleText,
  skipTitle = MINIGAMES_COPY.guessDock.defaultSkipTitle,
  inputRef,
}) => {
  return (
    <motion.div
      key="guess-input-panel"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.18 }}
      className="w-full space-y-2"
    >
      <form
        onSubmit={onSubmit}
        className={`w-full flex items-center gap-2 p-1.5 sm:p-2 bg-white dark:bg-slate-900 rounded-2xl border transition-all ${
          hasError
            ? 'border-rose-400 dark:border-rose-600 ring-2 ring-rose-500/20'
            : `border-slate-200/90 dark:border-slate-800 ${focusBorderClass}`
        }`}
      >
        <div className="relative flex-1 flex items-center pl-3">
          <Crosshair className="w-4 h-4 text-slate-400 dark:text-slate-500 shrink-0 pointer-events-none" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            disabled={isDisabled}
            placeholder={placeholder}
            autoComplete="off"
            spellCheck="false"
            className="w-full py-2.5 pl-2.5 pr-8 bg-transparent text-slate-900 dark:text-white font-semibold placeholder:text-slate-400 dark:placeholder:text-slate-500 placeholder:font-normal text-sm sm:text-base focus:outline-none"
          />

          {query && (
            <button
              type="button"
              onClick={onClearQuery}
              className="p-1 rounded-md text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={onSkip}
            disabled={isDisabled}
            className="px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/80 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white font-semibold text-xs flex items-center gap-1.5 cursor-pointer transition-colors active:scale-95 disabled:opacity-50"
            title={skipTitle}
          >
            <SkipForward className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{MINIGAMES_COPY.guessDock.skipButton}</span>
          </button>

          <button
            type="submit"
            disabled={isDisabled || !query.trim()}
            className={`px-5 py-2.5 rounded-xl disabled:bg-slate-100 dark:disabled:bg-slate-800 disabled:text-slate-400 dark:disabled:text-slate-500 disabled:cursor-not-allowed text-white font-bold text-xs flex items-center gap-1.5 cursor-pointer transition-all active:scale-95 shadow-sm ${submitButtonClass}`}
          >
            <span>{MINIGAMES_COPY.guessDock.guessButton}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </form>

      <div className="min-h-[20px] flex items-center justify-between px-2 text-xs">
        {hasError ? (
          <span className="text-rose-600 dark:text-rose-400 font-semibold flex items-center gap-1 truncate">
            <XCircle className="w-3.5 h-3.5 text-rose-500 dark:text-rose-400 shrink-0" />
            {errorText}
          </span>
        ) : incorrectAttempts.length > 0 ? (
          <div className="flex items-center gap-1 text-slate-400 dark:text-slate-500 text-[11px] truncate">
            <span>{MINIGAMES_COPY.guessDock.triedLabel}</span>
            {incorrectAttempts.slice(0, maxAttemptsShown).map((item, i) => (
              <span key={i} className="line-through text-slate-500 dark:text-slate-400 font-medium">
                {item}
              </span>
            ))}
          </div>
        ) : (
          <span className="text-slate-400 dark:text-slate-500 text-[11px] truncate">{idleText}</span>
        )}
      </div>
    </motion.div>
  );
};

