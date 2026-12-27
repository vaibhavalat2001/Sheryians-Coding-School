import type { Request, Response } from "express";
import type { NotesType } from "../types/notes.types.js";
export declare function createNoteController(req: Request<{}, {}, NotesType>, res: Response): Promise<void>;
export declare function getNoteController(req: Request<{
    id: string;
}, {}, {}>, res: Response): Promise<void>;
export declare function getAllNotesController(res: Response, req: Request): Promise<void>;
//# sourceMappingURL=notes.controller.d.ts.map