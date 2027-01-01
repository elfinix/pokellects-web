import React from 'react';

export const RedactedText: React.FC<{ text?: string }> = ({ text }) => {
  if (!text || typeof text !== 'string') return null;

  const parts = text.split(/(▢▢▢▢▢▢▢▢)/g);

  return (
    <span>
      {parts.map((part, i) =>
        part === '▢▢▢▢▢▢▢▢' ? (
          <span
            key={i}
            className="inline-block bg-teal-900 dark:bg-teal-700 text-teal-900 dark:text-teal-700 rounded-sm select-none mx-0.5 px-[0.35em] leading-tight"
            title="Redacted"
            style={{ minWidth: '4rem' }}
          >
            ▢▢▢▢▢▢▢
          </span>
        ) : (
          <span key={i}>{part}</span>
        )
      )}
    </span>
  );
};

