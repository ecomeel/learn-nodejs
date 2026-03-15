export interface Note {
  id: number;
  title: string;
  content: string;
  createdAt: Date;
  completed: boolean;
}

export type CreateNote = Omit<Note, 'id' | 'createdAt'>

export const notes: Note[] = [
  {
    id: 0,
    title: "Купить",
    content: "Купить воды",
    createdAt: new Date(),
    completed: false,
  }
];

export let currentId = 1;

export const generateId = () => currentId++