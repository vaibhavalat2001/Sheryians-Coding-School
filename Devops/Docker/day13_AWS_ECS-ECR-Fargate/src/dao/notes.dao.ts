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

//   async getNote(note: NotesType): Promise<NotesDocument> {

//   }

  constructor(NotesModel: typeof notesModel) {
    this.NotesModel = NotesModel;
  }
}
