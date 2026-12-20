import express from "express";
import morgan from "morgan";
import sendResponse from "../utils/response.utils.js";
const app = express();
app.use(express.json());
app.use(morgan("dev"));
// different formate for
/*
 *  /api/register
 *  res.status(201).json({
 *  message: string
 *  user: {
 *      }
 *  })
 */
/*
 *  /api/login
 *  res.status(200).json({
 *  message: string,
 *  data: {
 *      user: {
 *          }
 *      }
 *  })
 */
app.post("/api/register", (req, res) => {
    sendResponse(res, 200, "user registered");
});
export default app;
//# sourceMappingURL=app.js.map