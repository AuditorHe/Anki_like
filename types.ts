export interface Card {
  id: string;
  deckId: string;
  front: string;
  back: string;
  tags: string[];
  due: number; // timestamp
  state: CardState;
}

export enum CardState {
  New = 'New',
  Learning = 'Learning',
  Review = 'Review',
  Relearning = 'Relearning'
}

export interface Deck {
  id: string;
  name: string;
  description?: string;
  counts: {
    new: number;
    learning: number;
    review: number;
  };
}

export type View = 'decks' | 'study' | 'add' | 'browse' | 'stats';
