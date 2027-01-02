import type { Request, Response } from "express";
import type { NotesType } from "../types/notesType.js";
export declare function createNoteController(req: Request<{}, {}, NotesType>, res: Response): Promise<void>;
export declare function getNoteController(req: Request<{
    id: string;
}, {}, {}>, res: Response): Promise<void>;
export declare function getAllNotesController(req: Request, res: Response): Promise<void>;
export declare function updateNoteController(req: Request<{
    id: string;
}, {}, NotesType>, res: Response): Promise<void>;
export declare function deleteNoteController(req: Request<{
    id: string;
}, {}, {}>, res: Response): Promise<void>;
export declare function deleteAllNotesController(req: Request, res: Response): Promise<void>;
//# sourceMappingURL=notes.controller.d.ts.map