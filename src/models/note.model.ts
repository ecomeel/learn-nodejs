export interface Note {
  id: number;
  title: string;
  content: string;
  createdAt: Date;
}

export type CreateNote = Omit<Note, 'id' | 'createdAt'>

export const notes: Note[] = [
  {
    id: 0,
    title: "Купить",
    content: "Купить воды",
    createdAt: new Date()
  }
];

export let currentId = 1;

export const generateId = () => currentId++