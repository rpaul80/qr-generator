import { ChangeEvent, KeyboardEvent } from 'react';
import type { ValidationResult } from '../../types';
import styles from './URLInput.module.css';

interface URLInputProps {
  value: string;
  onChange: (value: string) => void;
  onGenerate: () => void;
  validationResult: ValidationResult;
  disabled?: boolean;
}

export function URLInput({
  value,
  onChange,
  onGenerate,
  validationResult,
  disabled = false
}: URLInputProps) {
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    onChange(e.target.value);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !disabled) {
      onGenerate();
    }
  };

  return (
    <div className={styles.container}>
      <label htmlFor="url-input" className={styles.label}>
        Enter URL
      </label>
      <input
        id="url-input"
        type="text"
        value={value}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        placeholder="https://example.com"
        className={`${styles.input} ${!validationResult.isValid ? styles.inputError : ''}`}
        disabled={disabled}
        aria-invalid={!validationResult.isValid}
        aria-describedby={validationResult.error ? 'url-error' : undefined}
      />
      {validationResult.error && (
        <p id="url-error" className={styles.error} role="alert">
          {validationResult.error}
        </p>
      )}
    </div>
  );
}
