import { registeruser } from "../controllers/user.controller.js";
import { Router } from "express";
import  upload from "../middlewares/multer.middlewares.js";

const userfiles=Router();
userfiles.post("/userfile",upload.single("pdf"),registeruser);

export {userfiles};