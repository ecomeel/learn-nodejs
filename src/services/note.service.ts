import { 
  type CreateNote, 
  generateId, 
  notes,
  type Note
} from "../models/note.model.ts"
import { findNoteByIndex } from "../utils/note.util.ts";
import { parseParamToBoolean } from "../utils/parseParams.ts";
import { paginate } from "../utils/usePagination.ts";

export const noteService = {
  getAllNotes: (page: number, limit: number) => {
    return paginate<Note>(notes, page, limit)
  },

  getNotesWithCompleteFilter: (
    isCompleted: string, 
    page: number, 
    limit: number
  ) => {
    const parseCompleted = parseParamToBoolean(isCompleted)
    
    return paginate(
      notes.filter(note => note.completed === parseCompleted),
      page,
      limit
    )
  },

  getNoteById: (id: number) => findNoteByIndex(id),

  addNote: (newNote: CreateNote) => {
    notes.push({
      ...newNote,
      id: generateId(),
      createdAt: new Date(),
      completed: false,
    })
  },

  changeNote: (noteId: number, newNote: CreateNote) => {
    const note = findNoteByIndex(noteId);

    notes[note.id] = {
      ...note,
      ...newNote,
    }
  },

  removeNote: (noteId: number) => {
    const note = findNoteByIndex(noteId)

    notes.splice(note.id, 1)
  },

  completeNote: (noteId: number) => {
    const note = findNoteByIndex(noteId);
    notes[note.id] = {
      ...notes[note.id],
      completed: true,
    }
  }
}