import type { Request, Response, NextFunction } from "express";
import NoteDaoInstance from "../dao/dao.notes.js";
import type { NotesType } from "../types/notes.type.js";
import sendResponse from "../utils/response.utils.js";

//  post: /api/notes/
export async function createNoteController(
  req: Request<{}, {}, NotesType>,
  res: Response,
) {
  const { title, description } = req.body;

  const newNote = await NoteDaoInstance.createNote({
    title,
    description,
  });

  sendResponse(res, 201, "Note Created Successfully", newNote);
}

//  get: /api/notes/:id
export async function getNoteController(
  req: Request<{ id: string }, {}, {}>,
  res: Response,
) {
  const { id } = req.params;

  const note = await NoteDaoInstance.getNoteById(id);

  if (!note) {
    sendResponse(res, 404, "Note not found");
    return;
  }

  sendResponse(res, 200, "Note retrieves successfully.", note);
}

//  get: /api/notes/
export async function getAllNotes(req: Request, res: Response) {
  const notes = await NoteDaoInstance.listNotes();

  if (!notes) {
    sendResponse(res, 404, "Notes not found");
    return;
  }

  sendResponse(res, 200, "All notes retrieves successfully", notes);
}
