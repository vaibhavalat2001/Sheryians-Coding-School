import type { Request, Response } from "express";
import type { NotesType } from "../types/notes.type.js";
export declare function createNoteController(req: Request<{}, {}, NotesType>, res: Response): Promise<void>;
export declare function getNoteController(req: Request<{
    id: string;
}, {}, {}>, res: Response): Promise<void>;
export declare function getAllNotes(req: Request, res: Response): Promise<void>;
//# sourceMappingURL=notes.controller.d.ts.map