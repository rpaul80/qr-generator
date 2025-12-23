import styles from './QRCodeDisplay.module.css';

interface QRCodeDisplayProps {
  qrCodeDataUrl: string;
  url: string;
}

export function QRCodeDisplay({ qrCodeDataUrl, url }: QRCodeDisplayProps) {
  return (
    <div className={styles.container}>
      <div className={styles.qrCode}>
        <img
          src={qrCodeDataUrl}
          alt={`QR Code for ${url}`}
          className={styles.image}
        />
      </div>
      <p className={styles.url}>{url}</p>
    </div>
  );
}
