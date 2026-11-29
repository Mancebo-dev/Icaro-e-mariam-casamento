import React, { useState, useEffect } from 'react';
import { Sparkles } from 'lucide-react';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export const CountdownSection: React.FC = () => {
  const targetDate = new Date('2027-03-06T15:30:00-03:00').getTime();

  const calculateTimeLeft = (): TimeLeft => {
    const now = new Date().getTime();
    const difference = targetDate - now;

    if (difference <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    }

    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((difference % (1000 * 60)) / 1000);

    return { days, hours, minutes, seconds };
  };

  const [timeLeft, setTimeLeft] = useState<TimeLeft>(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const pad = (num: number, digits: number = 2) => {
    return String(num).padStart(digits, '0');
  };

  const NumberBlock = ({ value, label, wide = false }: { value: string; label: string; wide?: boolean }) => (
    <div className={`flex flex-col items-center ${wide ? 'min-w-[74px]' : 'min-w-[54px]'}`}>
      <div className="font-libre-caslon italic text-[46px] sm:text-[52px] leading-none text-white tracking-wide tabular-nums drop-shadow-[0_2px_8px_rgba(0,0,0,0.28)] mb-2">
        {value}
      </div>
      <div className="font-outfit text-xs md:text-sm text-white/95 uppercase tracking-[0.2em] font-light drop-shadow-[0_1px_4px_rgba(0,0,0,0.28)]">
        {label}
      </div>
    </div>
  );

  const Divider = () => (
    <div className="flex flex-col items-center justify-center gap-2.5 pt-4 px-0.5" aria-hidden="true">
      <span className="w-[3px] h-[3px] rounded-full bg-white/85" />
      <span className="w-[3px] h-[3px] rounded-full bg-white/85" />
    </div>
  );

  return (
    <section
      id="contagem"
      className="relative z-10 w-full pt-12 pb-4 px-4 flex flex-col items-center justify-center"
    >
      <div className="w-full max-w-[400px] flex flex-col items-center">
        <div className="flex items-start justify-center gap-1.5 sm:gap-2 w-full">
          <NumberBlock value={String(timeLeft.days)} label="Dias" wide={timeLeft.days >= 100} />
          <Divider />
          <NumberBlock value={pad(timeLeft.hours, 2)} label="Horas" />
          <Divider />
          <NumberBlock value={pad(timeLeft.minutes, 2)} label="Min" />
          <Divider />
          <NumberBlock value={pad(timeLeft.seconds, 2)} label="Seg" />
        </div>

        <div className="mt-6 flex items-center justify-center gap-2 text-white/95 font-outfit text-sm font-light drop-shadow-[0_1px_6px_rgba(0,0,0,0.28)]">
          <Sparkles
            className="w-4 h-4 text-white/90 shrink-0"
            strokeWidth={1.6}
          />
          <span>Contagem para o Grande Dia</span>
        </div>
      </div>
    </section>
  );
};
