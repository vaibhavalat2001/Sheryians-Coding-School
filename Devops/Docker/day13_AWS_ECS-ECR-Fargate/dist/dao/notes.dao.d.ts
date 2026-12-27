import notesModel from "../models/notes.model.js";
import type { NotesDocument, NotesType } from "../types/notes.types.js";
declare class NoteDao {
    private NotesModel;
    createNote(note: NotesType): Promise<NotesDocument>;
    getNote(id: string): Promise<NotesDocument | null>;
    getAllNote(): Promise<NotesDocument[] | null>;
    constructor(NotesModel: typeof notesModel);
}
declare const NoteDaoInstance: NoteDao;
export default NoteDaoInstance;
//# sourceMappingURL=notes.dao.d.ts.map