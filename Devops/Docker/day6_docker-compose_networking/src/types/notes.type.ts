import type { InferSchemaType, HydratedDocument } from "mongoose";
import { notesSchema } from "../models/notes.model.js";

export type NotesType = InferSchemaType<typeof notesSchema>;
export type NotesDocument = HydratedDocument<NotesType>;
