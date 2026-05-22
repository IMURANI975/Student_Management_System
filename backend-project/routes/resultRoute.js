import express from "express"
import mongoose from "mongoose"
import Results from "../models/results.js"

const resultRoute = express.Router()

resultRoute.get("/" , async(req,res)=>{
    try {
        const getAll = await Results.find({}).sort({createdAt:-1})
        res.status(200).json(getAll)
    } catch (error) {
        res.status(400).json({error:error.message})
    }
})

resultRoute.get("/:id" , async(req,res)=>{
    const {id} = req.params
    try {
        const result = await Results.findById(id)
        if(!result){
            return res.status(404).json({error:"Result not found"})
        }
        res.status(200).json(result)
    } catch (error) {
        res.status(400).json({error:error.message})
    }
})

// Helper function to calculate grade based on percentage
const calculateGrade = (percentage) => {
    if (percentage >= 80) return "A";
    if (percentage >= 65) return "B";
    if (percentage >= 50) return "C";
    if (percentage >= 40) return "D";
    return "Fail";
};

resultRoute.post("/", async (req, res) => {
    const { 
        mathsMarks, 
        scienceMarks, 
        englishMarks, 
        kinyarwandaMarks, 
        socialMarks, 
        term, 
        studentID, 
        classCode 
    } = req.body;

    try {
        // Calculate total marks
        const totalMarks = (
            Number(mathsMarks || 0) + 
            Number(scienceMarks || 0) + 
            Number(englishMarks || 0) + 
            Number(kinyarwandaMarks || 0) + 
            Number(socialMarks || 0)
        );

        // Calculate percentage (5 subjects, assuming each is out of 100)
        const totalPossibleMarks = 5 * 100;
        const percentage = parseFloat(((totalMarks / totalPossibleMarks) * 100).toFixed(2));

        // Automatically determine grade from percentage
        const grade = calculateGrade(percentage);

        const create = await Results.create({ 
            mathsMarks, 
            scienceMarks, 
            englishMarks, 
            kinyarwandaMarks, 
            socialMarks, 
            term, 
            totalMarks, 
            percentage, 
            grade,          
            studentID, 
            classCode 
        });

        res.status(201).json(create);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});

resultRoute.delete("/:id" , async(req,res)=>{
    const {id} = req.params
    try {
        const deleteResult = await Results.findOneAndDelete({_id:id})
        res.status(200).json({mssg:"Result deleted successfully"})
    } catch (error) {
        res.status(400).json({error:error.message})
    }
})

resultRoute.patch("/:id", async (req, res) => {
    const { id } = req.params;
    const {
        mathsMarks,
        scienceMarks,
        englishMarks,
        kinyarwandaMarks,
        socialMarks,
        term,
        studentID,
        classCode
    } = req.body;

    try {
        // Fetch existing result to fill in missing fields
        const existingResult = await Results.findById(id);
        if (!existingResult) {
            return res.status(404).json({ error: "Result not found" });
        }

        // Use new value if provided, otherwise fall back to existing value
        const updatedMaths       = Number(mathsMarks       ?? existingResult.mathsMarks);
        const updatedScience     = Number(scienceMarks     ?? existingResult.scienceMarks);
        const updatedEnglish     = Number(englishMarks     ?? existingResult.englishMarks);
        const updatedKinyarwanda = Number(kinyarwandaMarks ?? existingResult.kinyarwandaMarks);
        const updatedSocial      = Number(socialMarks      ?? existingResult.socialMarks);

        // Recalculate total and percentage
        const totalMarks = updatedMaths + updatedScience + updatedEnglish + updatedKinyarwanda + updatedSocial;
        const totalPossibleMarks = 5 * 100;
        const percentage = parseFloat(((totalMarks / totalPossibleMarks) * 100).toFixed(2));

        // Automatically determine grade from percentage
        const grade = calculateGrade(percentage);

        const updateResult = await Results.findOneAndUpdate(
            { _id: id },
            {
                mathsMarks: updatedMaths,
                scienceMarks: updatedScience,
                englishMarks: updatedEnglish,
                kinyarwandaMarks: updatedKinyarwanda,
                socialMarks: updatedSocial,
                totalMarks,
                percentage,
                grade,          // auto-calculated, not from req.body
                term:      term      ?? existingResult.term,
                studentID: studentID ?? existingResult.studentID,
                classCode: classCode ?? existingResult.classCode,
            },
            { returnDocument: 'after'}
        );

        res.status(200).json({ mssg: "result updated successfully", result: updateResult });
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
});


export default resultRoute
