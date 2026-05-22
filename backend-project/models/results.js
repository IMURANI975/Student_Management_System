import mongoose from "mongoose";
import Students from "./students.js";
import Class from "./class.js";

const Schema = mongoose.Schema

const resultsSchema = Schema({
    mathsMarks:{
        type:Number,
        required:true
    },
    scienceMarks:{
        type:Number,
        required:true
    },
    englishMarks:{
        type:Number,
        required:true
    },
    kinyarwandaMarks:{
        type:Number,
        required:true
    },
    socialMarks:{
        type:Number,
        required:true
    },
    term:{
        type:Number,
        required:true
    },
    totalMarks:{
        type:Number,
        required:true
    },
    percentage:{
        type:String,
        required:true
    },
    grade:{
        type:String,
        requierd:true
    },
    studentID:{
        ref:"Students",
        required:true,
        type:mongoose.Schema.Types.ObjectId,
    },
    classCode:{
        ref:"Class",
        required:true,
        type:mongoose.Schema.Types.ObjectId
    },

},{timestamps:true})

export default mongoose.model("Results",resultsSchema)