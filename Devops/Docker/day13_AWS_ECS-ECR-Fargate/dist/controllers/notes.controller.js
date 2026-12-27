import NoteDaoInstance from "../dao/notes.dao.js";
import { sendResponse } from "../utils/sendResponse.utils.js";
export async function createNoteController(req, res) {
    const { title, description } = req.body;
    const newNote = await NoteDaoInstance.createNote({ title, description });
    sendResponse(res, 201, "Note Created successfully", newNote);
}
export async function getNoteController(req, res) {
    const { id } = req.params;
    const note = await NoteDaoInstance.getNote(id);
    if (!note) {
        sendResponse(res, 404, "Note not found");
        return;
    }
    sendResponse(res, 200, "Note retrieve successfully", note);
}
export async function getAllNotesController(res, req) {
    const notes = await NoteDaoInstance.getAllNote();
    if (!notes) {
        sendResponse(res, 404, "Notes not found");
        return;
    }
    sendResponse(res, 200, "Notes retrieves successfully");
}
//# sourceMappingURL=notes.controller.js.map