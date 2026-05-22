import mongoose from "mongoose";

const Schema = mongoose.Schema

const classSchema = Schema({
    className:{
        type:String,
        required:true,
        unique:true
    },
    classTeacher:{
        type:String,
        required:true,
        unique:true
    },
    academicYear:{
        type:String,
        required:true,
        unique:true
    }
},{timestamps:true})

export default mongoose.model("Class" , classSchema)