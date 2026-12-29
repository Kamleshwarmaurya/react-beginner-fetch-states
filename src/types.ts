export type Post = {
  userId: number;
  id: number;
  title: string;
  body: string;
};

/** Which part of the request lifecycle we are in. */
export type Status = 'loading' | 'success' | 'error';

export const API_URL = 'https://jsonplaceholder.typicode.com';

export const USER_IDS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
