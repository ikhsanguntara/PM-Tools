/**
 * Format a number to a string
 * @param {number} num 
 * @param {number} decimals 
 * @returns {string}
 */
export function formatNumber(num, decimals = 2) {
  if (num === null || num === undefined || isNaN(num)) return '0';
  return Number(num).toLocaleString('id-ID', { 
    minimumFractionDigits: decimals, 
    maximumFractionDigits: decimals 
  });
}

/**
 * Parse an Indonesian formatted number string to a number
 * @param {string} str 
 * @returns {number}
 */
export function parseIndonesianNumber(str) {
  if (!str) return 0;
  const cleaned = String(str).replace(/\./g, '').replace(/,/g, '.');
  const parsed = parseFloat(cleaned);
  return isNaN(parsed) ? 0 : parsed;
}

/**
 * Format as percentage
 * @param {number} num 
 * @returns {string}
 */
export function formatPercent(num) {
  return `${formatNumber(num)}%`;
}

/**
 * Format bobot
 * @param {number} num 
 * @returns {string}
 */
export function formatBobot(num) {
  return formatNumber(num, 2);
}

/**
 * Truncate text
 * @param {string} text 
 * @param {number} maxLength 
 * @returns {string}
 */
export function truncateText(text, maxLength = 50) {
  if (!text || text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
}
