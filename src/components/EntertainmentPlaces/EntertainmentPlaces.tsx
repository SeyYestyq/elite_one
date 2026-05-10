import { useState } from 'react';
import type { EntertainmentPlace } from '../../types';
import styles from './EntertainmentPlaces.module.css';

interface EntertainmentPlacesProps {
  places: EntertainmentPlace[];
}

export function EntertainmentPlaces({ places }: EntertainmentPlacesProps) {
  const [sortAsc, setSortAsc] = useState(true);

  const sortedPlaces = [...places].sort((a, b) =>
    sortAsc ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name)
  );

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>Места отдыха</h2>
          <button
            onClick={() => setSortAsc(!sortAsc)}
            className={styles.sortBtn}
          >
            Сортировка: {sortAsc ? 'от А до  Я' : ' от Я до А'}
          </button>
        </div>

        <div className={styles.placesGrid}>
          {sortedPlaces.map((place) => (
            <div key={place.id} className={styles.placeCard}>
              <img src={place.image} alt={place.name} className={styles.placeImage} />
              <div className={styles.placeContent}>
                <h3 className={styles.placeName}>{place.name}</h3>
                <p className={styles.placeDesc}>{place.description}</p>
                <div className={styles.placeRating}>
                  <span className={styles.ratingStar}>★</span>
                  <span className={styles.ratingValue}>{place.rating.toFixed(1)}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
