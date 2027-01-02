import NoteDaoInstance from "../dao/notes.dao.js";
import { sendResponse } from "../utils/sendResponse.utils.js";
//  Create New Note: /api/notes
export async function createNoteController(req, res) {
    const { title, description } = req.body;
    const newNote = await NoteDaoInstance.createNote({ title, description });
    if (!newNote) {
        sendResponse(res, 404, "Note not Created.", newNote);
    }
    sendResponse(res, 201, "Note Created Successfully", newNote);
}
//  Get note: /api/notes/:id
export async function getNoteController(req, res) {
    const { id } = req.params;
    const note = await NoteDaoInstance.getNote(id);
    if (!note) {
        sendResponse(res, 404, "Note not found of given id.");
    }
    sendResponse(res, 200, "Note retrieve successfully", note);
}
//  Get all notes: /api/note
export async function getAllNotesController(req, res) {
    const notes = await NoteDaoInstance.getAllNotes();
    if (notes?.length === 0) {
        sendResponse(res, 404, "Notes not found.");
    }
    sendResponse(res, 200, "All notes retrieves successfully", notes);
}
//  Update note: /api/notes/:id
export async function updateNoteController(req, res) {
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
export async function deleteNoteController(req, res) {
    const { id } = req.params;
    const deletedNote = await NoteDaoInstance.deleteNote(id);
    if (!deletedNote) {
        sendResponse(res, 404, "Note not found for delete.");
    }
    sendResponse(res, 200, "Note deleted successfully", deletedNote);
}
// Delete all notes: /api/notes/
export async function deleteAllNotesController(req, res) {
    const deletedNotes = await NoteDaoInstance.deleteAllNotes();
    if (!deletedNotes) {
        sendResponse(res, 404, "Notes not found");
    }
    sendResponse(res, 200, "All notes deleted successfully");
}
//# sourceMappingURL=notes.controller.js.map