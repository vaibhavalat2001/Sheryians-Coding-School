import express from "express";
import morgan from "morgan";
import notesRouter from "../routes/note.route.js";

let app = express();
app.use(express.json());
app.use(morgan("dev"));

app.use("/api/notes", notesRouter);

export default app;
