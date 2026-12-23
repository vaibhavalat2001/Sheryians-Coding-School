import notesModel from "../models/notes.model.js";
import type { NotesType, NotesDocument } from "../types/notes.type.js";

class NoteDao {
  private NotesModel: typeof notesModel;

  async createNote(note: NotesType): Promise<NotesDocument> {
    const newNote = await this.NotesModel.create({
      title: note.title,
      description: note.description,
    });
    return newNote;
  }

  async getNoteById(id: string): Promise<NotesDocument | null> {
    const note = await this.NotesModel.findById(id);
    return note;
  }

  async listNotes(): Promise<NotesDocument[] | null> {
    const notes = await this.NotesModel.find();
    return notes;
  }

  constructor(NotesModel: typeof notesModel) {
    this.NotesModel = NotesModel;
  }
}

const NoteDaoInstance = new NoteDao(notesModel);
export default NoteDaoInstance;
