import mongoose from "mongoose";
 const paperSchema=new mongoose.Schema({
    course_code:{
        type:String,
        required:true
    },
    course_name:{
        type:String,
        required:true
    },
    examyear:{
        type:Number,
        required:true
    },
    examtype:{
        type:String,
        required:true
    },
    pdfurl:{
        type:String,
        required:true
    }
 })
 export const paper=mongoose.model("paper",paperSchema)