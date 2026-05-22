import express from "express"
import mongoose from "mongoose"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import validator from "validator"
import users from "../models/users.js"

const userRoutes = express.Router()

userRoutes.post("/signup" , async(req,res)=>{
    const {name , email , password , role} = req.body
    try {
        if(!validator.isEmail(email)){
           return res.status(400).json({mssg:"Invalid email account"})
        }
        if(!validator.isStrongPassword(password)){
            return res.status(400).json({mssg:"Please create a strong password"})
        }
        const emailMatch = await users.findOne({email})

        if(emailMatch){
            return res.status(400).json({mssg:"Email account already in use"})
        }
        const hashed = await bcrypt.hash(password , 10)
        const user = await users.create({name , email , password:hashed , role})
        const token = jwt.sign({id:user._id},`${process.env.SECRET_KEY}`, {expiresIn:"2d"})
        res.status(201).json({data:user , token})
    } catch (error) {
        res.status(400).json({error:error.message})
    }
})

userRoutes.post("/signin" , async(req,res)=>{
    const {email , password} = req.body
   
    try {
        if(!validator.isEmail(email)){
           return res.status(400).json({mssg:"Invalid email account"})
        }
        const user = await users.findOne({email})
        if(!user){
            throw Error("email account does not exist")
        }
        const compare = await bcrypt.compare(password , user.password)
        const token = jwt.sign({id:user._id},`${process.env.SECRET_KEY}`, {expiresIn:"2d"})
        if(!compare){
             throw Error("Invalid password")
        }
        return res.status(200).json({mssg:"Loged In" , token})
    } catch (error) {
        res.status(400).json({error:error.message})
    }
})

export default userRoutes