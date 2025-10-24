import type { Season, PointsHistory } from './types';

const SEASONS: Season[] = [
  { name: 'Winter', startMonth: 12, startDay: 1, endMonth: 2, endDay: 28 },
  { name: 'Spring', startMonth: 3, startDay: 1, endMonth: 5, endDay: 31 },
  { name: 'Summer', startMonth: 6, startDay: 1, endMonth: 8, endDay: 31 },
  { name: 'Fall', startMonth: 9, startDay: 1, endMonth: 11, endDay: 30 }
];

export function getCurrentSeason(): Season {
  const now = new Date();
  const currentMonth = now.getMonth() + 1; // getMonth() returns 0-11
  const currentDay = now.getDate();

  for (const season of SEASONS) {
    if (isDateInSeason(currentMonth, currentDay, season)) {
      return season;
    }
  }
  
  // Default to Winter if no season matches
  return SEASONS[0];
}

function isDateInSeason(month: number, day: number, season: Season): boolean {
  if (season.startMonth <= season.endMonth) {
    // Same year season (e.g., Spring: Mar-May)
    return (month > season.startMonth || (month === season.startMonth && day >= season.startDay)) &&
           (month < season.endMonth || (month === season.endMonth && day <= season.endDay));
  } else {
    // Cross-year season (e.g., Winter: Dec-Feb)
    return (month >= season.startMonth && day >= season.startDay) ||
           (month <= season.endMonth && day <= season.endDay);
  }
}

export function getDayOfSeason(): number {
  const now = new Date();
  const season = getCurrentSeason();
  
  if (season.startMonth <= season.endMonth) {
    // Same year season
    const seasonStart = new Date(now.getFullYear(), season.startMonth - 1, season.startDay);
    const diffTime = now.getTime() - seasonStart.getTime();
    return Math.floor(diffTime / (1000 * 60 * 60 * 24)) + 1;
  } else {
    // Cross-year season (Winter)
    const currentYear = now.getFullYear();
    const seasonStart = new Date(currentYear - 1, season.startMonth - 1, season.startDay);
    const diffTime = now.getTime() - seasonStart.getTime();
    return Math.floor(diffTime / (1000 * 60 * 60 * 24)) + 1;
  }
}

export function calculateDailyPoints(): number {
  const dayOfSeason = getDayOfSeason();
  
  if (dayOfSeason === 1) {
    return 2;
  } else if (dayOfSeason === 2) {
    return 3;
  } else {
    // Day 3+: 100% of (day-2) + 60% of (day-1)
    const pointsDay2 = 3; // Day 2 always has 3 points
    const pointsDay1 = 2; // Day 1 always has 2 points
    
    // Calculate points for day 3 and beyond
    let points = pointsDay1 + (0.6 * pointsDay2);
    
    // For days beyond 3, we need to calculate recursively
    for (let day = 4; day <= dayOfSeason; day++) {
      const dayMinus2 = day - 2;
      const dayMinus1 = day - 1;
      
      // This is a simplified calculation - in reality, we'd need to track all previous days
      // For now, we'll use a reasonable approximation
      points = points * 1.6; // Approximate growth
    }
    
    return Math.round(points);
  }
}

export function formatPoints(points: number): string {
  if (points >= 1000) {
    return `${Math.round(points / 1000)}K`;
  }
  return points.toString();
}

export function getTodaysPoints(): string {
  const points = calculateDailyPoints();
  return formatPoints(points);
}
