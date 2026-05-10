import styles from './Header.module.css';

interface HeaderProps {
  title: string;
  country: string;
}

export function Header({ title, country }: HeaderProps) {
  return (
    <header className={styles.header}>
      <h1 className={styles.title}>{title}</h1>
      <p className={styles.subtitle}>{country}</p>
    </header>
  );
}
