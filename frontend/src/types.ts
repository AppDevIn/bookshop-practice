/** TypeScript copies of the GraphQL types. Keep them in step with backend/app/schema.py. */

export type Book = {
  id: string;
  title: string;
  price: number;
  stock: number;
  author: { name: string };
};
