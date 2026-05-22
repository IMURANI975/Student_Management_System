import express from "express"
import Results from "../models/results.js"

const reportRoute = express.Router()

reportRoute.get("/monthly", async (req, res) => {
    const today = new Date()
    const month = Number(req.query.month || today.getMonth() + 1)
    const year = Number(req.query.year || today.getFullYear())
    const { term, classCode } = req.query

    if (!Number.isInteger(month) || month < 1 || month > 12) {
        return res.status(400).json({ error: "month must be a number from 1 to 12" })
    }

    if (!Number.isInteger(year) || year < 2000) {
        return res.status(400).json({ error: "year must be a valid year" })
    }

    const startDate = new Date(year, month - 1, 1)
    const endDate = new Date(year, month, 1)

    const filter = {
        createdAt: {
            $gte: startDate,
            $lt: endDate
        }
    }

    if (term) {
        filter.term = Number(term)
    }

    if (classCode) {
        filter.classCode = classCode
    }

    try {
        const results = await Results.find(filter)
            .populate("studentID", "firstName lastName")
            .populate("classCode", "className")
            .sort({ totalMarks: -1 })

        const monthlyReport = results.map((result, index) => ({
            firstName: result.studentID?.firstName || "",
            lastName: result.studentID?.lastName || "",
            className: result.classCode?.className || "",
            totalMarks: result.totalMarks,
            percentage: result.percentage,
            grade: result.grade,
            rank: index + 1
        }))

        res.status(200).json({
            month,
            year,
            totalStudents: monthlyReport.length,
            report: monthlyReport
        })
    } catch (error) {
        res.status(400).json({ error: error.message })
    }
})

export default reportRoute
