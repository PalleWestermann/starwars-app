export interface Character {
  name: string;
  height: string;
  mass: string;
  birth_year: string;
  gender: string;
  // Add other properties as needed
}

export interface SwapiResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}
