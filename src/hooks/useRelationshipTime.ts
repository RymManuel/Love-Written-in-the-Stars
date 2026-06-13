import { useState, useEffect } from 'react';

export interface RelTime {
  years: number;
  months: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  totalDays: number;
}

// Live, auto-updating relationship duration from a start date.
export function useRelationshipTime(startISO: string): RelTime {
  const calc = (): RelTime => {
    const start = new Date(startISO);
    const now = new Date();
    let diff = now.getTime() - start.getTime();
    const totalDays = Math.floor(diff / 86400000);

    let years = now.getFullYear() - start.getFullYear();
    let months = now.getMonth() - start.getMonth();
    let days = now.getDate() - start.getDate();
    if (days < 0) {
      months -= 1;
      const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0).getDate();
      days += prevMonth;
    }
    if (months < 0) {
      years -= 1;
      months += 12;
    }
    const hours = now.getHours() - start.getHours();
    const adjHours = (hours + 24) % 24;
    return {
      years,
      months,
      days,
      hours: adjHours,
      minutes: now.getMinutes(),
      seconds: now.getSeconds(),
      totalDays,
    };
  };

  const [time, setTime] = useState<RelTime>(calc);

  useEffect(() => {
    const id = setInterval(() => setTime(calc()), 1000);
    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [startISO]);

  return time;
}
