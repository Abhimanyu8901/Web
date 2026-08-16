import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Clock, Sparkles, Calendar, PartyPopper } from 'lucide-react';
import confetti from 'canvas-confetti';
import { audioService } from '../../services/audioService';

interface CountdownSectionProps {
  personName: string;
  birthDate: string;
  onSetBirthDate?: (date: string) => void;
  readOnly?: boolean;
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isToday: boolean;
  isPast: boolean;
}

export const CountdownSection: React.FC<CountdownSectionProps> = ({
  personName,
  birthDate,
  onSetBirthDate,
  readOnly = false,
}) => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isToday: false,
    isPast: false,
  });
  const [hasCelebratedZero, setHasCelebratedZero] = useState(false);

  useEffect(() => {
    const calculateTime = () => {
      const now = new Date();
      // If birthDate is YYYY-MM-DD
      const [yearStr, monthStr, dayStr] = birthDate.split('-');
      const targetYear = parseInt(yearStr, 10) || now.getFullYear();
      const targetMonth = parseInt(monthStr, 10) - 1;
      const targetDay = parseInt(dayStr, 10);

      // Create target date for the upcoming birthday
      let target = new Date(now.getFullYear(), targetMonth, targetDay, 0, 0, 0);

      // If this year's birthday already passed and not today, check next year
      const isSameDay = now.getMonth() === targetMonth && now.getDate() === targetDay;
      if (isSameDay) {
        return {
          days: 0,
          hours: 0,
          minutes: 0,
          seconds: 0,
          isToday: true,
          isPast: false,
        };
      }

      if (now.getTime() > target.getTime() && !isSameDay) {
        target = new Date(now.getFullYear() + 1, targetMonth, targetDay, 0, 0, 0);
      }

      const diff = target.getTime() - now.getTime();
      if (diff <= 0) {
        return {
          days: 0,
          hours: 0,
          minutes: 0,
          seconds: 0,
          isToday: true,
          isPast: false,
        };
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / 1000 / 60) % 60);
      const seconds = Math.floor((diff / 1000) % 60);

      return {
        days,
        hours,
        minutes,
        seconds,
        isToday: false,
        isPast: false,
      };
    };

    const res = calculateTime();
    setTimeLeft(res);

    if (res.isToday && !hasCelebratedZero) {
      setHasCelebratedZero(true);
      audioService.playCelebrationFanfare();
      confetti({
        particleCount: 150,
        spread: 100,
        origin: { y: 0.6 },
        colors: ['#FF69B4', '#E91E63', '#CE93D8', '#FFD700'],
      });
    }

    const timer = setInterval(() => {
      const updated = calculateTime();
      setTimeLeft(updated);
    }, 1000);

    return () => clearInterval(timer);
  }, [birthDate, hasCelebratedZero]);

  const timeUnits = [
    { label: 'Days', value: timeLeft.days },
    { label: 'Hours', value: timeLeft.hours },
    { label: 'Minutes', value: timeLeft.minutes },
    { label: 'Seconds', value: timeLeft.seconds },
  ];

  return (
    <section id="countdown" className="relative py-20 px-4 sm:px-6 max-w-4xl mx-auto text-center z-10">
      <div className="text-center mb-8">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-pink-100/90 text-birthday-darkrose text-xs sm:text-sm font-semibold mb-3 border border-pink-200"
        >
          <Clock className="w-4 h-4 text-birthday-rose" />
          <span>Anticipation & Joy</span>
        </motion.div>
        <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-3">
          Counting Down to Your Special Day <span className="font-handwriting text-4xl sm:text-5xl text-birthday-rose">🎂</span>
        </h2>
        <p className="text-gray-600 max-w-xl mx-auto text-sm sm:text-base font-sans">
          Every second brings us closer to celebrating the incredible gift of your existence!
        </p>
      </div>

      <div className="glass-panel rounded-3xl p-8 sm:p-12 shadow-glass border border-pink-200/90 relative overflow-hidden flex flex-col items-center">
        {timeLeft.isToday ? (
          <div className="p-8 rounded-2xl bg-gradient-to-r from-birthday-rose via-birthday-primary to-birthday-darkrose text-white shadow-xl text-center max-w-lg animate-pulse-glow">
            <PartyPopper className="w-12 h-12 mx-auto mb-2 text-yellow-200 animate-bounce" />
            <h3 className="font-handwriting text-4xl sm:text-5xl font-bold mb-2">
              IT'S TODAY! 🎉🎂✨
            </h3>
            <p className="font-sans text-base sm:text-lg text-pink-100">
              Happy Birthday, {personName || 'Dearest'}! Today is all about you!
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 w-full max-w-2xl">
            {timeUnits.map((unit) => (
              <div
                key={unit.label}
                className="bg-white/90 rounded-2xl p-5 border border-pink-200 shadow-sm flex flex-col items-center justify-center hover:scale-105 transition-transform"
              >
                <span className="font-serif text-4xl sm:text-5xl font-bold bg-gradient-to-br from-birthday-darkrose to-birthday-rose bg-clip-text text-transparent">
                  {String(unit.value).padStart(2, '0')}
                </span>
                <span className="text-xs sm:text-sm font-semibold uppercase tracking-wider text-gray-500 mt-1">
                  {unit.label}
                </span>
              </div>
            ))}
          </div>
        )}

        {/* Date Selector Row (Creator Mode Only) */}
        {!readOnly && onSetBirthDate && (
          <div className="mt-8 pt-6 border-t border-pink-100 flex flex-wrap items-center justify-center gap-3 text-sm text-gray-600">
            <span className="flex items-center gap-1.5 font-medium">
              <Calendar className="w-4 h-4 text-birthday-rose" />
              Target Birthday Date:
            </span>
            <input
              type="date"
              value={birthDate}
              onChange={(e) => onSetBirthDate(e.target.value)}
              className="px-3 py-1.5 rounded-xl bg-white border border-pink-200 text-gray-800 text-sm focus:border-birthday-rose outline-none font-medium shadow-sm cursor-pointer"
            />
          </div>
        )}
      </div>
    </section>
  );
};
