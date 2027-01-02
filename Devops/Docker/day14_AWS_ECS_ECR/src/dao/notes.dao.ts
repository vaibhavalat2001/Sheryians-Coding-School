import type { DeleteResult } from "mongoose";
import notesModel from "../models/notes.model.js";
import type { NotesDocument, NotesType } from "../types/notesType.js";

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

  async getAllNotes(): Promise<NotesDocument[] | null> {
    const notes = await this.NotesModel.find();
    return notes;
  }

  async updateNote(id: string, body: NotesType): Promise<NotesDocument | null> {
    const updatedNote = await this.NotesModel.findByIdAndUpdate(id, body, {
      new: true,
    });
    return updatedNote;
  }

  async deleteNote(id: string): Promise<NotesDocument | null> {
    const deletedNote = await this.NotesModel.findByIdAndDelete(id);
    return deletedNote;
  }

  async deleteAllNotes(): Promise<DeleteResult | null> {
    const deletedNotes = await this.NotesModel.deleteMany();
    return deletedNotes;
  }

  constructor(NotesModel: typeof notesModel) {
    this.NotesModel = NotesModel;
  }
}

const NoteDaoInstance = new NoteDao(notesModel);
export default NoteDaoInstance;
