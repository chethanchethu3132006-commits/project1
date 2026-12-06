import { upload_to_cloudinary } from "./cloudinary";
const result = await upload_to_cloudinary("./src/cloudinary_test.pdf");

console.log("Complete response:", result);
console.log("PDF URL:", result?.secure_url);