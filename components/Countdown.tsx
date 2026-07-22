'use client';

import { useState, useEffect } from 'react';

interface CountdownTime {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

interface CountdownProps {
  targetDate: string;
}

export default function Countdown({ targetDate }: CountdownProps) {
  const [countdown, setCountdown] = useState<CountdownTime>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const calculateCountdown = () => {
      const target = new Date(targetDate).getTime();
      const now = new Date().getTime();
      const difference = target - now;

      if (difference > 0) {
        setCountdown({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      }
    };

    calculateCountdown();
    const timer = setInterval(calculateCountdown, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  const CountdownUnit = ({ value, label }: { value: number; label: string }) => (
    <div className="flex flex-col items-center gap-2">
      <div className="w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-white/70 backdrop-blur-sm flex items-center justify-center shadow-soft border border-white/50">
        <span className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-soft-pink to-lavender bg-clip-text text-transparent">
          {String(value).padStart(2, '0')}
        </span>
      </div>
      <p className="text-xs md:text-sm font-medium text-gray-600 uppercase tracking-wider">{label}</p>
    </div>
  );

  return (
    <div className="flex justify-center gap-4 md:gap-6 mt-8">
      <CountdownUnit value={countdown.days} label="Days" />
      <CountdownUnit value={countdown.hours} label="Hours" />
      <CountdownUnit value={countdown.minutes} label="Mins" />
      <CountdownUnit value={countdown.seconds} label="Secs" />
    </div>
  );
}