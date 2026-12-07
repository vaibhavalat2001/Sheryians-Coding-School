import { Router } from "express";
import { createNotesController } from "../controllers/notes.controller.js";

const router = Router();

/*
 *  POST:   api/notes
 *  req.body:   { title: string, description: string}
 */

router.get("/", createNotesController);

export default router;
