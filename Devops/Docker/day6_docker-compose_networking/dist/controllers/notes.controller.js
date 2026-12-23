import NoteDaoInstance from "../dao/dao.notes.js";
import sendResponse from "../utils/response.utils.js";
//  post: /api/notes/
export async function createNoteController(req, res) {
    const { title, description } = req.body;
    const newNote = await NoteDaoInstance.createNote({
        title,
        description,
    });
    sendResponse(res, 201, "Note Created Successfully", newNote);
}
//  get: /api/notes/:id
export async function getNoteController(req, res) {
    const { id } = req.params;
    const note = await NoteDaoInstance.getNoteById(id);
    if (!note) {
        sendResponse(res, 404, "Note not found");
        return;
    }
    sendResponse(res, 200, "Note retrieves successfully.", note);
}
//  get: /api/notes/
export async function getAllNotes(req, res) {
    const notes = await NoteDaoInstance.listNotes();
    if (!notes) {
        sendResponse(res, 404, "Notes not found");
        return;
    }
    sendResponse(res, 200, "All notes retrieves successfully", notes);
}
//# sourceMappingURL=notes.controller.js.map