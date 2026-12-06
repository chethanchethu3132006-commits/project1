import { v2 as cloudinary } from "cloudinary"
import fs from "fs"

const cloudinaryConfig = cloudinary.config({
    cloud_name: process.env.cloudinary_name,
    api_key: process.env.cloudinary_key,
    api_secret: process.env.cloudinary_secret
})
const upload_to_cloudinary = async function(localfilepath){
    try {
        if(!localfilepath){
            return null;
        }
        const response= await cloudinary.uploader.upload(localfilepath,{
            resource_type:"raw"
        })
        console.log("file upload success on cloudinary ",response.secure_url)
        fs.unlinkSync(localfilepath)
        return response;
    } catch (error) {
        console.error("error came while uploading to cloudinary",error)
    }
}
export {upload_to_cloudinary,cloudinaryConfig}