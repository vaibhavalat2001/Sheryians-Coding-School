import notesModel from "../models/notes.model.js";
import type { NotesDocument, NotesType } from "../types/notes.types.js";

class NoteDao {
  private NotesModel: typeof notesModel;

  async createNote(note: NotesType): Promise<NotesDocument> {
    const newNote = await this.NotesModel.create({
      title: note.title,
      description: note.description,
    });
    return newNote;
  }

  async getNote(id: string): Promise<NotesDocument | null> {
    const note = await this.NotesModel.findById(id);
    return note;
  }

  async getAllNote(): Promise<NotesDocument[] | null> {
    const notes = await this.NotesModel.find();
    return notes;
  }

  constructor(NotesModel: typeof notesModel) {
    this.NotesModel = NotesModel;
  }
}

const NoteDaoInstance = new NoteDao(notesModel);

export default NoteDaoInstance;
