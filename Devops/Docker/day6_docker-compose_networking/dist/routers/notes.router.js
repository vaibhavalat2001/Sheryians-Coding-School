import { Router } from "express";
import { createNoteController, getAllNotes, getNoteController, } from "../controllers/notes.controller.js";
const router = Router();
router.post("/", createNoteController);
router.get("/:id", getNoteController);
router.get("/", getAllNotes);
export default router;
//# sourceMappingURL=notes.router.js.map