import { NoteType, NoteDocument } from "../types/note.type.js";
import noteModel from "../models/notes.model.js";

class NoteDao {
  private NoteModel: typeof noteModel;
  async createNotes(note: NoteType): Promise<NoteDocument> {
    const newNote = await this.NoteModel.create(note);
    return newNote;
  }

  async getNoteById(id: string): Promise<NoteDocument | null> {
    const note = this.NoteModel.findById(id);
    return note;
  }

  async listNotes(): Promise<NoteDocument[] | null> {
    const notes = this.NoteModel.find();
    return notes;
  }

  constructor(NoteModel: typeof noteModel) {
    this.NoteModel = NoteModel;
  }
}

const NoteDaoInstance = new NoteDao(noteModel);

export default NoteDaoInstance;
