import { useEffect, useState } from 'react';

interface TimeRemaining {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  expired: boolean;
  targetYear: number;
}

function getTargetJanuaryFirst(): Date {
  const now = new Date();
  return new Date(now.getFullYear() + 1, 0, 1, 0, 0, 0, 0);
}

function calculateTimeRemaining(target: Date): TimeRemaining {
  const diff = target.getTime() - Date.now();

  if (diff <= 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      expired: true,
      targetYear: target.getFullYear(),
    };
  }

  const totalSeconds = Math.floor(diff / 1000);
  return {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
    expired: false,
    targetYear: target.getFullYear(),
  };
}

export function CountdownTimer() {
  const [targetDate] = useState<Date>(() => getTargetJanuaryFirst());
  const [remaining, setRemaining] = useState<TimeRemaining>(() =>
    calculateTimeRemaining(targetDate),
  );

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setRemaining(calculateTimeRemaining(targetDate));
    }, 1000);
    return () => window.clearInterval(intervalId);
  }, [targetDate]);

  const pad = (value: number) => String(value).padStart(2, '0');

  const segments = [
    { label: 'DAYS', value: pad(remaining.days) },
    { label: 'HRS', value: pad(remaining.hours) },
    { label: 'MIN', value: pad(remaining.minutes) },
    { label: 'SEC', value: pad(remaining.seconds) },
  ];

  return (
    <div
      className="mx-auto w-full max-w-md"
      aria-label={`Countdown ending January 1, ${remaining.targetYear}`}
    >
      <p className="mb-2.5 text-center text-xs font-medium tracking-wider text-[#E6B84C]">
        {remaining.expired
          ? `Enrollment Closed — January 1, ${remaining.targetYear}`
          : `Offer Ends January 1, ${remaining.targetYear} at Midnight`}
      </p>

      <div className="grid grid-cols-4 gap-2 sm:gap-3">
        {segments.map((segment) => (
          <div
            key={segment.label}
            className="flex flex-col items-center justify-center rounded border border-[#1E3B2E] bg-[#0B1C14] py-2.5 px-2"
          >
            <span className="font-mono text-2xl sm:text-3xl font-semibold tabular-nums leading-none text-white">
              {segment.value}
            </span>
            <span className="mt-1.5 text-[10px] font-semibold tracking-wider text-[#8DA89A]">
              {segment.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
