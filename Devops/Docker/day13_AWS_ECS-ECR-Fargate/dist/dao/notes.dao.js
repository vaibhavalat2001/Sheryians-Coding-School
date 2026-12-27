import notesModel from "../models/notes.model.js";
class NoteDao {
    NotesModel;
    async createNote(note) {
        const newNote = await this.NotesModel.create({
            title: note.title,
            description: note.description,
        });
        return newNote;
    }
    async getNote(id) {
        const note = await this.NotesModel.findById(id);
        return note;
    }
    async getAllNote() {
        const notes = await this.NotesModel.find();
        return notes;
    }
    constructor(NotesModel) {
        this.NotesModel = NotesModel;
    }
}
const NoteDaoInstance = new NoteDao(notesModel);
export default NoteDaoInstance;
//# sourceMappingURL=notes.dao.js.map