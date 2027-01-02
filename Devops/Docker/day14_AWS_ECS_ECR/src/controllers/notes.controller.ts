import type { Request, Response } from "express";
import type { NotesType } from "../types/notesType.js";
import NoteDaoInstance from "../dao/notes.dao.js";
import { sendResponse } from "../utils/sendResponse.utils.js";

//  Create New Note: /api/notes
export async function createNoteController(
  req: Request<{}, {}, NotesType>,
  res: Response,
) {
  const { title, description } = req.body;

  const newNote = await NoteDaoInstance.createNote({ title, description });
  if (!newNote) {
    sendResponse(res, 404, "Note not Created.", newNote);
  }

  sendResponse(res, 201, "Note Created Successfully", newNote);
}

//  Get note: /api/notes/:id
export async function getNoteController(
  req: Request<{ id: string }, {}, {}>,
  res: Response,
) {
  const { id } = req.params;

  const note = await NoteDaoInstance.getNote(id);

  if (!note) {
    sendResponse(res, 404, "Note not found of given id.");
  }

  sendResponse(res, 200, "Note retrieve successfully", note);
}

//  Get all notes: /api/note
export async function getAllNotesController(req: Request, res: Response) {
  const notes = await NoteDaoInstance.getAllNotes();

  if (notes?.length === 0) {
    sendResponse(res, 404, "Notes not found.");
  }
  sendResponse(res, 200, "All notes retrieves successfully", notes);
}

//  Update note: /api/notes/:id
export async function updateNoteController(
  req: Request<{ id: string }, {}, NotesType>,
  res: Response,
) {
  const { title, description } = req.body;
  const { id } = req.params;

  const updatedNote = await NoteDaoInstance.updateNote(id, {
    title,
    description,
  });

  if (!updatedNote) {
    sendResponse(res, 404, "Note not found for update");
  }

  sendResponse(res, 200, "Note updated successfully", updatedNote);
}

// Delete note: /api/notes/:id
export async function deleteNoteController(
  req: Request<{ id: string }, {}, {}>,
  res: Response,
) {
  const { id } = req.params;
  const deletedNote = await NoteDaoInstance.deleteNote(id);
  if (!deletedNote) {
    sendResponse(res, 404, "Note not found for delete.");
  }
  sendResponse(res, 200, "Note deleted successfully", deletedNote);
}

// Delete all notes: /api/notes/
export async function deleteAllNotesController(req: Request, res: Response) {
  const deletedNotes = await NoteDaoInstance.deleteAllNotes();
  if (!deletedNotes) {
    sendResponse(res, 404, "Notes not found");
  }
  sendResponse(res, 200, "All notes deleted successfully");
}
