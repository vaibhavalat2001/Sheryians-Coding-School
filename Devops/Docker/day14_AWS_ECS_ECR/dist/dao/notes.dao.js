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
    async getAllNotes() {
        const notes = await this.NotesModel.find();
        return notes;
    }
    async updateNote(id, body) {
        const updatedNote = await this.NotesModel.findByIdAndUpdate(id, body, {
            new: true,
        });
        return updatedNote;
    }
    async deleteNote(id) {
        const deletedNote = await this.NotesModel.findByIdAndDelete(id);
        return deletedNote;
    }
    async deleteAllNotes() {
        const deletedNotes = await this.NotesModel.deleteMany();
        return deletedNotes;
    }
    constructor(NotesModel) {
        this.NotesModel = NotesModel;
    }
}
const NoteDaoInstance = new NoteDao(notesModel);
export default NoteDaoInstance;
//# sourceMappingURL=notes.dao.js.map