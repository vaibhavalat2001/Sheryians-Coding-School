import type { Request, Response } from "express";
import { NoteType } from "../types/note.type.js";
import NoteDao from "../dao/notes.dao.js";
import sendResponse from "../utils/response.utils.js";

export async function createNotesController(
  req: Request<{}, {}, NoteType>, // Request<{req.params}, {res.body}, {req.body}>
  res: Response,
) {
  const { title, description } = req.body;

  const newNote = await NoteDao.createNotes({
    title,
    description,
  });

  sendResponse(res, 201, "Note created successfully", newNote);
}
