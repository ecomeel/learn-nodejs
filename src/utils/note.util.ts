import { 
  notes, 
} from "../models/note.model.ts"

export const findNoteByIndex = (noteId: number) => {
  const foundIndexNote = notes.findIndex((note) => note.id === noteId);

  if (foundIndexNote === -1) {
    throw new Error("Заметка не найдена!")
  }

  return notes[foundIndexNote]
}