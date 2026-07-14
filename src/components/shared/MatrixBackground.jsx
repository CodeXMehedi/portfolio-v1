'use client';

import { useEffect, useState } from 'react';

const symbols = [
  '0',
  '1',
  '{}',
  '()',
  '</>',
  'const',
  'let',
  '=>',
  'React',
  'Next',
  'MongoDB',
  'Node',
  'JS',
];

export default function MatrixBackground() {
  const [columns, setColumns] = useState([]);

  useEffect(() => {
    const generated = Array.from({ length: 40 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      duration: 12 + Math.random() * 8,
      delay: Math.random() * -20,
      chars: Array.from({ length: 20 }, () => ({
        text: symbols[Math.floor(Math.random() * symbols.length)],
        isRed: Math.random() > 0.5,
      })),
    }));

    setColumns(generated);
  }, []);

  if (columns.length === 0) return null;

  return (
    <div
      className="
        absolute
        inset-0
        overflow-hidden
        pointer-events-none
        [mask-image:linear-gradient(to_bottom,black_0%,black_45%,transparent_75%)]
        [-webkit-mask-image:linear-gradient(to_bottom,black_0%,black_45%,transparent_70%)]
      "
    >
      {columns.map(column => (
        <div
          key={column.id}
          className="matrix-column"
          style={{
            left: `${column.left}%`,
            animationDuration: `${column.duration}s`,
            animationDelay: `${column.delay}s`,
          }}
        >
          {column.chars.map((char, index) => (
            <span
              key={index}
              className={`font-mono text-xs whitespace-nowrap ${
                char.isRed ? 'text-red-500/45' : 'text-white/30'
              }`}
            >
              {char.text}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}
