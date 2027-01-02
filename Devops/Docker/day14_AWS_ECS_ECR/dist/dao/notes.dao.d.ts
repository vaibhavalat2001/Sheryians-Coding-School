import type { DeleteResult } from "mongoose";
import notesModel from "../models/notes.model.js";
import type { NotesDocument, NotesType } from "../types/notesType.js";
declare class NoteDao {
    private NotesModel;
    createNote(note: NotesType): Promise<NotesDocument>;
    getNote(id: string): Promise<NotesDocument | null>;
    getAllNotes(): Promise<NotesDocument[] | null>;
    updateNote(id: string, body: NotesType): Promise<NotesDocument | null>;
    deleteNote(id: string): Promise<NotesDocument | null>;
    deleteAllNotes(): Promise<DeleteResult | null>;
    constructor(NotesModel: typeof notesModel);
}
declare const NoteDaoInstance: NoteDao;
export default NoteDaoInstance;
//# sourceMappingURL=notes.dao.d.ts.map