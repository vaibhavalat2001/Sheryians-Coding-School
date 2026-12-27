import { Router } from "express";
import { createNoteController, getAllNotesController, getNoteController, } from "../controllers/notes.controller.js";
const router = Router();
//  post: /api/notes
router.post("/", createNoteController);
//  get: /api/notes/:id
router.get("/", getNoteController);
//  get: /api/notes
router.get("/", getAllNotesController);
export default router;
//# sourceMappingURL=notes.router.js.map