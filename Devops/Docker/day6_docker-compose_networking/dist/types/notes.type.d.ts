import type { InferSchemaType, HydratedDocument } from "mongoose";
import { notesSchema } from "../models/notes.model.js";
export type NotesType = Pick<InferSchemaType<typeof notesSchema>, "title" | "description">;
export type NotesDocument = HydratedDocument<NotesType>;
//# sourceMappingURL=notes.type.d.ts.map