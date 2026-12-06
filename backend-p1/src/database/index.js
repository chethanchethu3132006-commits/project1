import mongoose from "mongoose";
import { GridFSBucket } from "mongodb";

const dbname = "project1";

let gfsBucket;

const connect_DB = async () => {
    try {
        await mongoose.connect(
            process.env.MONGODB_URL + "/" + dbname
        );

        console.log("Database connected successfully");

        gfsBucket = new GridFSBucket(
            mongoose.connection.db,
            {
                bucketName: "pdfs"
            }
        );

        console.log("GridFS initialized successfully");

    } catch (error) {
        console.log("Database connection error:", error.message);
        throw error;
    }
};

export { gfsBucket };
export default connect_DB;
