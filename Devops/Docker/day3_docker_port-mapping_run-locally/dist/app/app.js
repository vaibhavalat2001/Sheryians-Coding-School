import express from "express";
import morgan from "morgan";
let app = express();
app.use(express.json());
app.use(morgan("dev"));
app.get("/", (req, res) => {
    res.status(200).json({
        message: "docker port mapped",
    });
});
app.get("/api", (req, res) => {
    res.status(201).json({
        message: "api created successfully",
    });
});
app.get("/update", (req, res) => {
    res.status(200).json({
        message: "successfully updated",
    });
});
export default app;
//# sourceMappingURL=app.js.map