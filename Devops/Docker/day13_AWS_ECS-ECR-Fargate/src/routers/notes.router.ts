import { Router } from "express";
import {
  createNoteController,
  deleteAllNotesController,
  deleteNoteController,
  getAllNotesController,
  getNoteController,
  updateNoteController,
} from "../controllers/notes.controller.js";

const router = Router();

//  post: /api/notes
router.post("/", createNoteController);

//  get: /api/notes/:id
router.get("/:id", getNoteController);

//  get: /api/notes
router.get("/", getAllNotesController);

//  update: /api/notes/:id
router.put("/:id", updateNoteController);

//  delete: /api/notes/:id
router.delete("/:id", deleteNoteController);

//  delete: /api/notes
router.delete("/", deleteAllNotesController);

export default router;
