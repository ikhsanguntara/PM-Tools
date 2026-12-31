import { format, parseISO, isWithinInterval, startOfWeek, endOfWeek, addWeeks, differenceInWeeks, isBefore, isAfter } from 'date-fns';
import { id } from 'date-fns/locale';

/**
 * Format a date string or object
 * @param {string|Date} dateStr 
 * @returns {string}
 */
export function formatDate(dateStr) {
  if (!dateStr) return '';
  const date = typeof dateStr === 'string' ? parseISO(dateStr) : dateStr;
  return format(date, 'dd MMM yyyy', { locale: id });
}

/**
 * Format a date range
 * @param {string|Date} start 
 * @param {string|Date} end 
 * @returns {string}
 */
export function formatDateRange(start, end) {
  if (!start || !end) return '';
  const startDate = typeof start === 'string' ? parseISO(start) : start;
  const endDate = typeof end === 'string' ? parseISO(end) : end;
  
  const startFormat = startDate.getMonth() === endDate.getMonth() ? 'dd' : 'dd MMM';
  return `${format(startDate, startFormat, { locale: id })} - ${format(endDate, 'dd MMM yyyy', { locale: id })}`;
}

/**
 * Get current week ID from an array of weeks
 * @param {Array} weeks 
 * @returns {string|null}
 */
export function getCurrentWeekId(weeks) {
  if (!weeks || weeks.length === 0) return null;
  const now = new Date();
  
  const currentWeek = weeks.find(week => {
    const start = parseISO(week.startDate);
    const end = parseISO(week.endDate);
    return isWithinInterval(now, { start, end });
  });

  return currentWeek ? currentWeek.id : null;
}

/**
 * Get formatted label for a week
 * @param {Object} week 
 * @returns {string}
 */
export function getWeekLabel(week) {
  if (!week) return '';
  return `W${week.weekNumber} (${formatDateRange(week.startDate, week.endDate)})`;
}

/**
 * Check if a week is past
 * @param {Object} week 
 * @returns {boolean}
 */
export function isWeekPast(week) {
  if (!week || !week.endDate) return false;
  return isBefore(parseISO(week.endDate), new Date());
}

/**
 * Check if a week is current
 * @param {Object} week 
 * @returns {boolean}
 */
export function isWeekCurrent(week) {
  if (!week || !week.startDate || !week.endDate) return false;
  const now = new Date();
  const start = parseISO(week.startDate);
  const end = parseISO(week.endDate);
  return isWithinInterval(now, { start, end });
}
