import type { Request, Response } from "express";
import type { NotesType } from "../types/notes.types.js";
import NoteDaoInstance from "../dao/notes.dao.js";
import { sendResponse } from "../utils/sendResponse.utils.js";

//  post: /api/notes
export async function createNoteController(
  req: Request<{}, {}, NotesType>,
  res: Response,
) {
  const { title, description } = req.body;

  const newNote = await NoteDaoInstance.createNote({ title, description });

  sendResponse(res, 201, "Note Created successfully", newNote);
}

//  get:  /api/notes/:id
export async function getNoteController(
  req: Request<{ id: string }, {}, {}>,
  res: Response,
) {
  const { id } = req.params;

  const note = await NoteDaoInstance.getNote(id);

  if (!note) {
    sendResponse(res, 404, "Note not found");
    return;
  }
  sendResponse(res, 200, "Note retrieve successfully", note);
}

//  get:  /api/notes
export async function getAllNotesController(req: Request, res: Response) {
  const notes = await NoteDaoInstance.getAllNote();
  if (notes?.length === 0) {
    sendResponse(res, 404, "Notes not found");
  }

  sendResponse(res, 200, "Notes retrieves successfully", notes);
}

//  put:  /api/notes/:id
export async function updateNoteController(
  req: Request<{ id: string }, {}, { title: string; description: string }>,
  res: Response,
) {
  const { id } = req.params;
  const { title, description } = req.body;

  const updatedNote = await NoteDaoInstance.updateNote(id, {
    title,
    description,
  });

  if (!updatedNote) {
    sendResponse(res, 404, "Note not found for update.");
  }

  sendResponse(res, 200, "Note updated successfully", updatedNote);
}

//  delete: /api/notes/:id
export async function deleteNoteController(
  req: Request<{ id: string }, {}, {}>,
  res: Response,
) {
  const { id } = req.params;
  const deleteNote = await NoteDaoInstance.deleteNote(id);
  if (!deleteNote) {
    sendResponse(res, 404, "Note not found for delete.");
  }
  sendResponse(res, 200, "Note deleted successfully.", deleteNote);
}

// delete many: /api/notes
export async function deleteAllNotesController(req: Request, res: Response) {
  const deletedNotes = await NoteDaoInstance.deleteAllNotes();

  if (!deletedNotes) {
    sendResponse(res, 404, "Notes not found for delete.");
  }
  sendResponse(res, 200, "All notes deleted successfully.", deletedNotes);
}
