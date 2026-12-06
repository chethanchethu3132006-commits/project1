import router from 'express';
import { searchpapers } from "../controllers/search.controller.js";

const searchrouter=router();
searchrouter.get("/searchpapers",searchpapers);
export {searchrouter};