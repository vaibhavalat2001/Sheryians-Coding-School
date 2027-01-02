import type { Request, Response } from "express";
import type { NotesType } from "../types/notesType.js";

export function sendResponse<T extends unknown>(
  res: Response,
  statusCode: number,
  message: string,
  data?: T,
) {
  res.status(statusCode).json({
    message,
    data,
  });
}
