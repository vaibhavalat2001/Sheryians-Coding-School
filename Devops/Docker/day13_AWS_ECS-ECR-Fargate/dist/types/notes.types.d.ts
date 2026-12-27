import type { InferSchemaType, HydratedDocument } from "mongoose";
import type { notesSchema } from "../models/notes.model.js";
export type NotesType = Pick<InferSchemaType<typeof notesSchema>, "title" | "description">;
export type NotesDocument = HydratedDocument<NotesType>;
//# sourceMappingURL=notes.types.d.ts.map