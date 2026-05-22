import express from "express"
import Students from "../models/students.js"

const studentRoute = express.Router()

studentRoute.get("/" , async(req,res)=>{
    try {
        const getAll = await Students.find({})
        res.status(200).json(getAll)
    } catch (error) {
        res.status(400).json({error:error.message})
    }
})

studentRoute.post("/" , async(req,res)=>{
    const { firstName , lastName , gender , dateOfBirth , classCode } = req.body
    try {
        const create = await Students.create({  firstName , lastName , gender , dateOfBirth , classCode })
        res.status(200).json({mssg:"student registerd successfully"})
    } catch (error) {
        res.status(400).json({error:error.message})
    }
})

export default studentRoute