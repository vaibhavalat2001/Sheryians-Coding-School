import { Router } from "express";
import {
  createNotesController,
  getNoteController,
} from "../controllers/notes.controller.js";
import asyncHandler from "../utils/error.utils.js";

const router = Router();

/*
 *  POST:   api/notes
 *  req.body:   { title: string, description: string}
 */

router.post("/", asyncHandler(createNotesController));

/*
 *  GET:  api/notes/:id
 *  Retrieves all notes
 */
router.get("/:id", asyncHandler(getNoteController));

export default router;
