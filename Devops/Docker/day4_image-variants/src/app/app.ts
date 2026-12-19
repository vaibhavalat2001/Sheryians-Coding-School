import express from "express";

import morgan from "morgan";

const app = express();

app.use(express.json());
app.use(morgan("dev"));

app.get("/", (req, res) => {
  res.status(200).json({
    message: "request received",
  });
});

app.get("/api", (req, res) => {
  res.status(201).json({
    message: "api created",
  });
});  
  
    
export default app;
