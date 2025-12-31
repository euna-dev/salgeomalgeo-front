export interface Game {
  id: number;
  title: string;
  image: string;
  description: string;
  genre: string;
  releaseYear: number;
  rating: number;
}

export type SwipeAction = 'buy' | 'skip' | 'maybe';

export interface SwipedGame extends Game {
  action: SwipeAction;
}
