import { Router } from "express";
import { createNoteController, deleteAllNotesController, deleteNoteController, getAllNotesController, getNoteController, updateNoteController, } from "../controllers/notes.controller.js";
const router = Router();
// create note: /api/notes
router.post("/", createNoteController);
// get note: /api/notes/:id
router.get("/:id", getNoteController);
// get notes: /api/notes
router.get("/", getAllNotesController);
// update note: /api/notes/:id
router.put("/:id", updateNoteController);
// delete note: /api/notes/:id
router.delete("/:id", deleteNoteController);
// delete all notes: /api/notes
router.delete("/", deleteAllNotesController);
export default router;
//# sourceMappingURL=notes.router.js.map