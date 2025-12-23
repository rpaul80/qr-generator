import { useState, useCallback } from 'react';
import { generateQRCode } from '../utils/qrCodeGenerator';
import type { QRCodeOptions } from '../types';

interface UseQRCodeReturn {
  qrCodeDataUrl: string | null;
  isGenerating: boolean;
  error: string | null;
  generateQR: (text: string, options?: QRCodeOptions) => Promise<void>;
  clearQR: () => void;
}

export function useQRCode(): UseQRCodeReturn {
  const [qrCodeDataUrl, setQrCodeDataUrl] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const generateQR = useCallback(async (text: string, options?: QRCodeOptions) => {
    setIsGenerating(true);
    setError(null);

    try {
      const dataUrl = await generateQRCode(text, options);
      setQrCodeDataUrl(dataUrl);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to generate QR code';
      setError(errorMessage);
      setQrCodeDataUrl(null);
    } finally {
      setIsGenerating(false);
    }
  }, []);

  const clearQR = useCallback(() => {
    setQrCodeDataUrl(null);
    setError(null);
  }, []);

  return {
    qrCodeDataUrl,
    isGenerating,
    error,
    generateQR,
    clearQR
  };
}
