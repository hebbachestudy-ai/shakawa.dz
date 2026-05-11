import { Timestamp } from 'firebase/firestore';

/**
 * Robustly formats a date that could be a Firestore Timestamp, an ISO string, or a Date object.
 */
export const formatDate = (date: any, locale: string = 'ar-DZ'): string => {
  if (!date) return '---';

  try {
    // If it's a Firestore Timestamp
    if (date instanceof Timestamp) {
      return date.toDate().toLocaleDateString(locale);
    }
    
    // If it's an object with seconds (common when data is serialized or from raw snapshot)
    if (typeof date === 'object' && 'seconds' in date) {
      return new Date(date.seconds * 1000).toLocaleDateString(locale);
    }

    // Try normal Date constructor
    const d = new Date(date);
    if (!isNaN(d.getTime())) {
      return d.toLocaleDateString(locale);
    }
  } catch (err) {
    console.error('Error formatting date:', err);
  }

  return '---';
};

/**
 * Robustly formats a date and time.
 */
export const formatDateTime = (date: any, locale: string = 'ar-DZ'): string => {
  if (!date) return '---';

  try {
    if (date instanceof Timestamp) {
      return date.toDate().toLocaleString(locale);
    }
    
    if (typeof date === 'object' && 'seconds' in date) {
      return new Date(date.seconds * 1000).toLocaleString(locale);
    }

    const d = new Date(date);
    if (!isNaN(d.getTime())) {
      return d.toLocaleString(locale);
    }
  } catch (err) {
    console.error('Error formatting datetime:', err);
  }

  return '---';
};
