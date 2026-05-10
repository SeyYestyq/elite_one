import type { Monument } from '../../types';
import styles from './Monuments.module.css';

interface MonumentsProps {
  monuments: Monument[];
}

export function Monuments({ monuments }: MonumentsProps) {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <h2 className={styles.title}>Известные памятники</h2>

        <div className={styles.monumentsList}>
          {monuments.map((monument) => (
            <div key={monument.id} className={styles.monumentItem}>
              <img src={monument.image} alt={monument.name} className={styles.monumentImage} />
              <div className={styles.monumentContent}>
                <div className={styles.monumentHeader}>
                  <h3 className={styles.monumentName}>{monument.name}</h3>
                  <span className={styles.monumentYear}>{monument.year}</span>
                </div>
                <p className={styles.monumentDesc}>{monument.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
