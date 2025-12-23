import type { ValidationResult } from '../types';

export function validateURL(url: string): ValidationResult {
  if (!url || url.trim() === '') {
    return {
      isValid: false,
      error: 'URL cannot be empty'
    };
  }

  try {
    const urlObj = new URL(url);

    if (!urlObj.protocol.startsWith('http')) {
      return {
        isValid: false,
        error: 'URL must start with http:// or https://'
      };
    }

    return { isValid: true };
  } catch {
    return {
      isValid: false,
      error: 'Please enter a valid URL (e.g., https://example.com)'
    };
  }
}
