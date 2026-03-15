import type { Request, Response } from "express"
import { type CreateNote } from "../models/note.model.ts"
import { noteService } from "../services/note.service.ts"

interface Pagination {
  page: string;
  limit: string;
}

export const getNotes = (
  req: Request<{}, {}, {}, {
    completed?: string,
    page?: string,
    limit?: string,
  }>,
  res: Response
) => {
  const completed = req.query.completed;
  const page = +(req.query.page || 1);
  const limit = +(req.query.limit || 1);


  if (completed) {
    res.json(noteService.getNotesWithCompleteFilter(completed, page, limit))
  }

  res.json(noteService.getAllNotes(page, limit))
}

export const getNoteById = (
  req: Request<{ complete: boolean }>,
  res: Response
) => {
  const id = +req.params.id;

  try {
    const note = noteService.getNoteById(id);
    res.json(note)
  } catch (err: any) {
    res.status(400).json({ message: err.message })
  }
}

export const createNote = (
  req: Request<{}, {}, CreateNote>, 
  res: Response
) => {
  const body = req.body;

  try {
    noteService.addNote(body)
    res.status(201).send("Заметка добавлена")
  } catch (err: any) {
    res.status(400).json({ message: err.message })
  }
}

export const updateNote = (
  req: Request<{ id: number }, {}, CreateNote>,
  res: Response,
) => {
  const body = req.body;
  const noteId = +req.params.id;

  try {
    noteService.changeNote(noteId, body);
    res.send("Заметка обновлена")
  } catch (err: any) {
    res.status(404).json({ message: err.message })
  }
}

export const deleteNote = (
  req: Request<{ id: number }>,
  res: Response
) => {
  const noteId = +req.params.id;

  try {
    noteService.removeNote(noteId);
    res.send("Заметка успешно удалена")
  } catch (err: any) {
    res.status(400).json({ message: err.message })
  }
}

export const patchNote = (
  req: Request<{ id: string }>,
  res: Response
) => {
  const noteId = +req.params.id

  try {
    noteService.completeNote(noteId);
    res.send("Заметка помечена выполненной")
  } catch(err: any) {
    res.status(400).json({ message: err.message })
  }
}