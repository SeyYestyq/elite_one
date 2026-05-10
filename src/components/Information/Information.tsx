import styles from './Information.module.css';

interface InformationProps {
  description: string;
  population: number;
  founded: number;
}

export function Information({ description, population, founded }: InformationProps) {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <h2 className={styles.title}>О городе</h2>
        <div className={styles.grid}>
          <div className={styles.statCard}>
            <div className={styles.statLabel}>Население</div>
            <div className={styles.statValue}>{population.toLocaleString()} чел.</div>
          </div>
          <div className={styles.statCard}>
            <div className={styles.statLabel}>Год основания</div>
            <div className={styles.statValue}>{founded}</div>
          </div>
        </div>

        <p className={styles.description}>{description}</p>
      </div>
    </section>
  );
}
