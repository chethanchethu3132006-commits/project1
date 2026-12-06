
import { gfsBucket } from "../database/index.js";
import { Readable } from "stream";
import { paper } from "../datamodels/papers.model.js";

const registeruser = async (req, res) => {
    try {
        const { course_code, course_name, examyear, examtype } = req.body;
        if(!course_code || !course_name || !examyear || !examtype){
            return res.status(400).json({
                message: "All fields are required"
            });
        }
        if (!req.file) {
            return res.status(400).json({
                message: "PDF file not received"
            });
        }

        console.log("PDF received:", req.file.originalname);

        const uploadStream = gfsBucket.openUploadStream(
            req.file.originalname,
            {
                contentType: req.file.mimetype
            }
        );

        await new Promise((resolve, reject) => {
            uploadStream.on("finish", resolve);
            uploadStream.on("error", reject);

            Readable.from([req.file.buffer]).pipe(uploadStream);
        });

        const fileId = uploadStream.id;

        await paper.create({
            course_code: course_code,
            course_name: course_name,
            examyear: examyear,
            examtype: examtype,
            pdfurl: fileId.toString()
        });

        return res.status(200).json({
            message: "PDF and details uploaded successfully",
            fileId: fileId
        });

    } catch (error) {
        console.error("Upload controller error:", error);

        return res.status(500).json({
            message: error.message
        });
    }
};

export { registeruser };