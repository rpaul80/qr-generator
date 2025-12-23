import { printQRCode } from '../../utils/printHelper';
import styles from './PrintButton.module.css';

interface PrintButtonProps {
  disabled?: boolean;
}

export function PrintButton({ disabled = false }: PrintButtonProps) {
  return (
    <button
      onClick={printQRCode}
      disabled={disabled}
      className={styles.button}
      aria-label="Print QR Code"
    >
      Print QR Code
    </button>
  );
}
