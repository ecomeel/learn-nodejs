import express from "express"
import { 
  getNotes, 
  getNoteById,
  createNote,
  updateNote,
  deleteNote,
  patchNote,
} from "../controllers/notes.controller.ts";

const router = express.Router();

router.get("/", getNotes)

router.get("/:id", getNoteById)

router.post("/", createNote)

router.put("/:id", updateNote)

router.patch("/:id/complete", patchNote)

router.delete("/:id", deleteNote)

export default router;