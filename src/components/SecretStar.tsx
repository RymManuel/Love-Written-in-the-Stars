import React from 'react';
import { useSecretStars } from './SecretStarContext';

interface Props {
  index: number;
  style?: React.CSSProperties;
  className?: string;
}

// A hidden, subtly pulsing star that reveals a romantic message on click.
const SecretStar: React.FC<Props> = ({ index, style, className }) => {
  const { reveal, isFound } = useSecretStars();
  const found = isFound(index);

  return (
    <button
      onClick={() => reveal(index)}
      aria-label="A hidden secret star — click to reveal a message"
      style={style}
      className={`absolute z-30 group ${className || ''}`}
    >
      <span className="relative block">
        <span
          className={`block rounded-full transition-all duration-500 ${
            found
              ? 'w-2.5 h-2.5 bg-[#FFD700] shadow-[0_0_14px_5px_rgba(255,215,0,0.7)]'
              : 'w-1.5 h-1.5 bg-yellow-200/70 shadow-[0_0_8px_2px_rgba(255,215,0,0.4)] animate-pulse group-hover:scale-150'
          }`}
        />
      </span>
    </button>
  );
};

export default SecretStar;
