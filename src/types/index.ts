export interface QRCodeOptions {
  errorCorrectionLevel?: 'L' | 'M' | 'Q' | 'H';
  width?: number;
  margin?: number;
}

export interface ValidationResult {
  isValid: boolean;
  error?: string;
}
