import notesModel from "../models/notes.model.js";
import type { NotesType, NotesDocument } from "../types/notes.type.js";
declare class NoteDao {
    private NotesModel;
    createNote(note: NotesType): Promise<NotesDocument>;
    getNoteById(id: string): Promise<NotesDocument | null>;
    listNotes(): Promise<NotesDocument[] | null>;
    constructor(NotesModel: typeof notesModel);
}
declare const NoteDaoInstance: NoteDao;
export default NoteDaoInstance;
//# sourceMappingURL=dao.notes.d.ts.map