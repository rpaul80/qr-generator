import { useState } from 'react';
import { URLInput } from '../URLInput/URLInput';
import { QRCodeDisplay } from '../QRCodeDisplay/QRCodeDisplay';
import { PrintButton } from '../PrintButton/PrintButton';
import { useURLValidation } from '../../hooks/useURLValidation';
import { useQRCode } from '../../hooks/useQRCode';
import styles from './QRCodeGenerator.module.css';

export function QRCodeGenerator() {
  const [url, setUrl] = useState('');
  const { validationResult, validate, clearValidation } = useURLValidation();
  const { qrCodeDataUrl, isGenerating, error, generateQR } = useQRCode();

  const handleUrlChange = (newUrl: string) => {
    setUrl(newUrl);
    if (validationResult.error) {
      clearValidation();
    }
  };

  const handleGenerate = async () => {
    const isValid = validate(url);
    if (isValid) {
      await generateQR(url);
    }
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>QR Code Generator</h1>
      <p className={styles.subtitle}>
        Generate QR codes for your URLs - perfect for Christmas presents that haven't arrived yet!
      </p>

      <div className={styles.inputSection}>
        <URLInput
          value={url}
          onChange={handleUrlChange}
          onGenerate={handleGenerate}
          validationResult={validationResult}
          disabled={isGenerating}
        />

        <button
          onClick={handleGenerate}
          disabled={isGenerating || !url}
          className={styles.generateButton}
        >
          {isGenerating ? 'Generating...' : 'Generate QR Code'}
        </button>
      </div>

      {error && (
        <div className={styles.errorMessage} role="alert">
          {error}
        </div>
      )}

      {qrCodeDataUrl && (
        <div className={styles.resultSection}>
          <QRCodeDisplay qrCodeDataUrl={qrCodeDataUrl} url={url} />
          <PrintButton disabled={isGenerating} />
        </div>
      )}
    </div>
  );
}
