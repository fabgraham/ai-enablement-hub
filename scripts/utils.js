/**
 * ============================================
 * AI Enablement Hub - Utility Functions
 * ============================================
 */

/**
 * Format date in UK format: DD MMM YYYY
 * Examples: 02 Nov 2025, 15 Jan 2024
 *
 * @param {Date} date - Date object to format
 * @returns {string} - Formatted date string
 */
export function formatDateUK(date) {
  const options = { day: '2-digit', month: 'short', year: 'numeric' };
  return new Intl.DateTimeFormat('en-GB', options).format(date);
}

/**
 * Show toast notification
 * @param {string} message - Message to display
 * @param {number} duration - Duration in milliseconds (default: 3000)
 */
export function showToast(message, duration = 3000) {
  const toast = document.getElementById('toast');
  const toastMessage = document.getElementById('toastMessage');

  toastMessage.textContent = message;
  toast.style.display = 'block';

  setTimeout(() => {
    toast.style.display = 'none';
  }, duration);
}

/**
 * Show inline alert
 * @param {string} elementId - ID of the alert element
 * @param {string} message - Message to display
 * @param {string} type - Alert type ('error' or 'success')
 */
export function showInlineAlert(elementId, message, type = 'error') {
  const alert = document.getElementById(elementId);
  if (!alert) return;

  alert.textContent = message;
  alert.className = type === 'success' ? 'inline-alert inline-alert--success' : 'inline-alert';
  alert.style.display = 'flex';

  setTimeout(() => {
    alert.style.display = 'none';
  }, 5000);
}

/**
 * Hide inline alert
 * @param {string} elementId - ID of the alert element
 */
export function hideInlineAlert(elementId) {
  const alert = document.getElementById(elementId);
  if (alert) {
    alert.style.display = 'none';
  }
}

/**
 * Validate file type
 * @param {File} file - File to validate
 * @returns {boolean} - True if valid, false otherwise
 */
export function isValidFileType(file) {
  const allowedExtensions = ['.doc', '.docx', '.pdf'];
  const fileName = file.name.toLowerCase();
  return allowedExtensions.some(ext => fileName.endsWith(ext));
}

/**
 * Validate file size (max 10 MB)
 * @param {File} file - File to validate
 * @returns {boolean} - True if valid, false otherwise
 */
export function isValidFileSize(file) {
  const maxSize = 10 * 1024 * 1024; // 10 MB in bytes
  return file.size <= maxSize;
}

/**
 * Validate URL format
 * @param {string} url - URL to validate
 * @returns {boolean} - True if valid, false otherwise
 */
export function isValidUrl(url) {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
}

/**
 * Copy text to clipboard
 * @param {string} text - Text to copy
 * @returns {Promise<boolean>} - True if successful
 */
export async function copyToClipboard(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (error) {
    console.error('Failed to copy to clipboard:', error);
    return false;
  }
}

/**
 * Escape HTML to prevent XSS
 * @param {string} text - Text to escape
 * @returns {string} - Escaped text
 */
export function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

/**
 * Truncate text to specified length
 * @param {string} text - Text to truncate
 * @param {number} maxLength - Maximum length
 * @returns {string} - Truncated text with ellipsis
 */
export function truncateText(text, maxLength) {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
}

/**
 * Get ISO week number for a date
 * @param {Date} date - Date object
 * @returns {number} - Week number (1-53)
 */
export function getWeekNumber(date) {
  const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  const dayNum = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  return Math.ceil((((d - yearStart) / 86400000) + 1) / 7);
}

/**
 * Get the Monday of a given ISO week
 * @param {number} year - Four digit year
 * @param {number} week - ISO week number (1-53)
 * @returns {Date} - Date object representing the Monday of the ISO week
 */
export function getStartOfISOWeek(year, week) {
  const simple = new Date(Date.UTC(year, 0, 1 + (week - 1) * 7));
  const dayOfWeek = simple.getUTCDay();
  const isoWeekStart = new Date(simple);

  if (dayOfWeek === 0) {
    isoWeekStart.setUTCDate(simple.getUTCDate() - 6);
  } else if (dayOfWeek <= 4) {
    isoWeekStart.setUTCDate(simple.getUTCDate() - dayOfWeek + 1);
  } else {
    isoWeekStart.setUTCDate(simple.getUTCDate() + (8 - dayOfWeek));
  }

  return isoWeekStart;
}
