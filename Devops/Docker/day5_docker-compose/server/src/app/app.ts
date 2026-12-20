import express from "express";
import morgan from "morgan";
import sendResponse from "../utils/response.utils.js";

const app = express();

app.use(express.json());
app.use(morgan("dev"));

// different formate for
/*
 *  /api/auth/register
 *  res.body = {
 *  message: string
 *  user: {}
 *  }
 */

/*
 *  /api/auth/login
 *  res.body = {
 *  message: string,
 *  data: {
 *      user: {}
 *      }
 *  }
 */

app.get("/api/register", (req, res) => {
  sendResponse(res, 200, "user registered");
});

export default app;
