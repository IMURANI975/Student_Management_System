import mongoose from "mongoose";
import Class from "./class.js";

const Schema = mongoose.Schema

const studentSchema = Schema({
    firstName:{
        type:String,
        required:true,
    },
    lastName:{
        type:String,
        required:true,
    },
    gender:{
        type:String,
        required:true,
    },
    dateOfBirth:{
        type:String,
        required:true,
    },
    classCode:{
        ref:"Class",
        required:true,
        type:mongoose.Schema.Types.ObjectId
    },
},{timestamps:true})

export  default mongoose.model("Students" , studentSchema)