import styles from './Footer.module.css';

interface FooterProps {
  cityName: string;
}

export function Footer({ cityName }: FooterProps) {
  return (
    <footer className={styles.footer}>
      <p className={styles.text}>© 2026 {cityName} — Все права защищены</p>
    </footer>
  );
}
