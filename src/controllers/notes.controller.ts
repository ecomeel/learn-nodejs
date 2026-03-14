import type { Request, Response } from "express"
import { 
  type CreateNote, 
  generateId, 
  notes, 
} from "../models/note.model.ts"

export const getNotes = (req: Request, res: Response) => {
  res.json(notes)
}

export const getNoteById = (req: Request, res: Response) => {
  const id = +req.params.id;

  const foundNote = notes.find((note) => note.id === id);

  if (!foundNote) {
    res.status(404).send("Заметка не найдена")
  }

  res.json(foundNote)
}

export const createNote = (
  req: Request<{}, {}, CreateNote>, 
  res: Response
) => {
  const body = req.body;

  notes.push({
    ...body,
    id: generateId(),
    createdAt: new Date(),
  })

  res.status(201).send("Заметка добавлена")
}

export const updateNote = (
  req: Request<{ id: number }, {}, CreateNote>,
  res: Response,
) => {
  const body = req.body;
  const noteId = +req.params.id;

  const foundNoteIdx = notes.findIndex((note) => note.id === noteId);

  if (foundNoteIdx === -1) {
    res.status(404).send("Заметка не найдена")
  }

  notes[foundNoteIdx] = {
    ...notes[foundNoteIdx],
    ...body,
  }

  res.send("Заметка обновлена")
}

export const deleteNote = (
  req: Request<{ id: number }>,
  res: Response
) => {
  const noteId = +req.params.id;

  const foundNoteIdx = notes.findIndex((note) => note.id === noteId);

  if (foundNoteIdx === -1) {
    res.status(404).send("Заметка не найдена")
  }

  delete notes[foundNoteIdx]

  res.send("Заметка успешно удалена")
}