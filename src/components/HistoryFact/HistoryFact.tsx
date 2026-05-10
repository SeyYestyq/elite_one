import { useState } from 'react';
import type { HistoryFact } from '../../types';
import styles from './HistoryFact.module.css';

interface HistoryFactProps {
  facts: HistoryFact[];
}

const PREVIEW_LENGTH = 100;

export function HistoryFact({ facts }: HistoryFactProps) {
  const [currentFact, setCurrentFact] = useState<HistoryFact | null>(null);
  const [isExpanded, setIsExpanded] = useState(false);

  const getRandomFact = () => {
    const randomIndex = Math.floor(Math.random() * facts.length);
    setCurrentFact(facts[randomIndex]);
    setIsExpanded(false);
  };

  const toggleExpand = () => {
    setIsExpanded(!isExpanded);
  };

  const renderFactText = () => {
    if (!currentFact) return null;

    const text = currentFact.fact;
    const needsTruncation = text.length > PREVIEW_LENGTH;

    if (!needsTruncation || isExpanded) {
      return <p className={styles.factText}>{text}</p>;
    }

    return (
      <>
        <p className={styles.factText}>{text.slice(0, PREVIEW_LENGTH)}...</p>
        <button onClick={toggleExpand} className={styles.expandBtn}>
          Читать далее
        </button>
      </>
    );
  };

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <h2 className={styles.title}>Исторический факт</h2>
        <button onClick={getRandomFact} className={styles.button}>
          Показать случайный факт
        </button>
        {currentFact && (
          <div className={styles.card}>
            <p className={styles.factYear}><strong>{currentFact.year} год</strong></p>
            {renderFactText()}
            {isExpanded && (
              <button onClick={toggleExpand} className={styles.expandBtn}>
                Скрыть
              </button>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
