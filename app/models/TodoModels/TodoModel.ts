export type Todo = {
  id: number;
  content: string;
  completed: boolean;
  createdAt: number; // Store the timestamp for easier sorting
};
