import express from "express";
import cors from "cors";

const app=express();
app.use(cors({
    origin: "http://localhost:5173"
}));
app.use(express.json());
app.get("/api/test", (req, res) => {
    console.log("GET request received!");

    res.status(200).json({
        message: "Backend connected successfully"
    });
});
export default app;
