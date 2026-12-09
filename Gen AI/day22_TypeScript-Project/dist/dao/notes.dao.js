import noteModel from "../models/notes.model.js";
class NoteDao {
    NoteModel;
    async createNotes(note) {
        const newNote = await this.NoteModel.create(note);
        return newNote;
    }
    async getNoteById(id) {
        const note = this.NoteModel.findById(id);
        return note;
    }
    async listNotes() {
        const notes = this.NoteModel.find();
        return notes;
    }
    constructor(NoteModel) {
        this.NoteModel = NoteModel;
    }
}
const NoteDaoInstance = new NoteDao(noteModel);
export default NoteDaoInstance;
