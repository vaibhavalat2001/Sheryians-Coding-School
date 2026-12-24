import type { Request, Response } from "express";
import type { NotesType } from "../types/notes.types.js";

async function createNoteController(
  req: Request<{}, {}, NotesType>,
  res: Response,
) {
  const { title, description } = req.body;


}
