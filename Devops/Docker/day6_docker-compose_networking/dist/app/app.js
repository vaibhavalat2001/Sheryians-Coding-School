import express from "express";
import morgan from "morgan";
import sendResponse from "../utils/response.utils.js";
import notesRouter from "../routers/notes.router.js";
const app = express();
app.use(express.json());
app.use(morgan("dev"));
// notes router
app.use("/api/notes", notesRouter);
/*
 *  api/auth/register
 *  res.body = {
 *      message: string,
 *      data: string
 *  }
 */
/*
 *  api/auth/login
 *  res.body = {
 *      message: string,
 *      user: {
 *              data: {}
 *      }
 *  }
 */
app.get("/api/auth/register", (req, res) => {
    sendResponse(res, 200, "registered successfully");
});
app.get("/api/auth/login", (req, res) => {
    sendResponse(res, 2000, "login successfully");
});
export default app;
//# sourceMappingURL=app.js.map