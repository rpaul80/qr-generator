import { useState, useCallback } from 'react';
import { validateURL } from '../utils/urlValidator';
import type { ValidationResult } from '../types';

export function useURLValidation() {
  const [validationResult, setValidationResult] = useState<ValidationResult>({
    isValid: true
  });

  const validate = useCallback((url: string): boolean => {
    const result = validateURL(url);
    setValidationResult(result);
    return result.isValid;
  }, []);

  const clearValidation = useCallback(() => {
    setValidationResult({ isValid: true });
  }, []);

  return {
    validationResult,
    validate,
    clearValidation
  };
}
