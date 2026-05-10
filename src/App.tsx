import { useState } from 'react';
import { Header } from './components/Header/Header';
import { Information } from './components/Information/Information';
import { EntertainmentPlaces } from './components/EntertainmentPlaces/EntertainmentPlaces';
import { Monuments } from './components/Monuments/Monuments';
import { HistoryFact } from './components/HistoryFact/HistoryFact';
import { Footer } from './components/Footer/Footer';
import { cityInfo } from './data/data';
import { places } from './data/places';
import { monuments } from './data/monuments';
import { historyFacts } from './data/historyFacts';
import styles from './App.module.css';

function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <div className={`${styles.app} ${styles[theme]}`}>
      <Header title={cityInfo.name} country={cityInfo.country} />
      <button onClick={toggleTheme} className={styles.themeButton}>
        {theme === 'light' ? 'Тёмная тема' : 'Светлая тема'}
      </button>
      <Information
        description={cityInfo.description}
        population={cityInfo.population}
        founded={cityInfo.founded}
      />
      <EntertainmentPlaces places={places} />
      <Monuments monuments={monuments} />
      <HistoryFact facts={historyFacts} />
      <Footer cityName={cityInfo.name} />
    </div>
  );
}

export default App;
