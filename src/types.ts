export interface Monument {
  id: number;
  name: string;
  description: string;
  year: string;
  image: string;
}

export interface EntertainmentPlace {
  id: number;
  name: string;
  description: string;
  rating: number;
  image: string;
}

export interface HistoryFact {
  id: number;
  year: number;
  fact: string;
}
