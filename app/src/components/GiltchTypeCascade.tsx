import { useRef, useEffect, useState } from 'react';

interface GiltchTypeCascadeProps {
  text: string;
  className?: string;
  trigger?: boolean;
  speed?: number;
}

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*';

export default function GiltchTypeCascade({
  text,
  className = '',
  trigger = true,
  speed = 30,
}: GiltchTypeCascadeProps) {
  const [displayChars, setDisplayChars] = useState<string[]>(text.split('').map(() => ' '));
  const [settledCount, setSettledCount] = useState(0);
  const rafRef = useRef<number>(0);
  const lastUpdateRef = useRef(0);
  const hasTriggeredRef = useRef(false);

  useEffect(() => {
    if (!trigger || hasTriggeredRef.current) return;
    hasTriggeredRef.current = true;

    const chars = text.split('');
    const settled = new Array(chars.length).fill(false);
    let settledIndex = 0;

    const startTime = performance.now();

    const animate = (now: number) => {
      rafRef.current = requestAnimationFrame(animate);

      if (now - lastUpdateRef.current < speed) return;
      lastUpdateRef.current = now;

      // Advance the settled boundary
      const elapsed = now - startTime;
      const newSettledIndex = Math.min(Math.floor(elapsed / speed), chars.length);

      if (newSettledIndex > settledIndex) {
        settledIndex = newSettledIndex;
        // Mark characters up to settledIndex as settled
        for (let i = 0; i < settledIndex; i++) {
          settled[i] = true;
        }
      }

      const newDisplay = chars.map((char, i) => {
        if (char === ' ') return ' ';
        if (settled[i]) return char;
        return CHARS[Math.floor(Math.random() * CHARS.length)];
      });

      setDisplayChars(newDisplay);
      setSettledCount(settledIndex);

      // Check if all settled
      const allSettled = settled.every((s) => s);
      if (allSettled) {
        cancelAnimationFrame(rafRef.current);
      }
    };

    rafRef.current = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafRef.current);
    };
  }, [trigger, text, speed]);

  return (
    <span className={className} aria-label={text}>
      {displayChars.map((char, i) => (
        <span
          key={i}
          style={{
            opacity: i < settledCount ? 1 : 0.6,
            transition: 'opacity 0.1s',
          }}
        >
          {char === ' ' ? '\u00A0' : char}
        </span>
      ))}
    </span>
  );
}
