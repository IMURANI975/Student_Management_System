import express from "express"
import Class from "../models/class.js"

const classRoute = express.Router()

classRoute.get("/" , async(req,res)=>{
    try {
        const getAll = await Class.find({})
        res.status(200).json(getAll)
    } catch (error) {
        res.status(400).json({error:error.message})
    }
})

classRoute.post("/" , async(req,res)=>{
    const { className , classTeacher , academicYear} = req.body
    try {
        const create = await Class.create({  className , classTeacher , academicYear })
        res.status(200).json({mssg:"class created successfully"})
    } catch (error) {
        res.status(400).json({error:error.message})
    }
})

export default classRoute