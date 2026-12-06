import app from "./app.js";
import dotenv from "dotenv";
import connectDB from "./src/database/index.js";
dotenv.config();

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
})
await connectDB();


import {userfiles} from "../backend-p1/src/routes/user.routes.js";
import {searchrouter} from "../backend-p1/src/routes/search.routes.js";



app.use("/register",userfiles);
app.use("/search",searchrouter);