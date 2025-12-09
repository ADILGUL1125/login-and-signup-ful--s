import express from "express";
let userroute =express.Router()
import jwt from "jsonwebtoken"
import mongoose from "mongoose";
import account from "../../modals/account/account.js";

let authenticateUser = (req, res, next) => {
    try {
        let token = req?.headers?.authorization.split(" ")[1];
        // console.log(token)

        if (!token) {
            return res.status(401).send({
                message: "token not provided!"
            })
        }

        let decodedToken = jwt.verify(token, process.env.JWT_SECRET)
        if (!decodedToken) {
            return res.status(401).send({
                message: "invalid token!"
            })
        
        }

        req.user = decodedToken;
        next()
    } catch (error) {
        console.log(error)
        res.status(401).send({
            message: error.message || "invalid token call!"
        })
    }
}


userroute.get('/' , authenticateUser,async (req,res)=>{
    try {
        let user =req.user
        let alluser =await account.find({
           email:{$ne:user.email}
        },{password:0,__v:0})
        // console.log(alluser)
        res.json({
            message:"get all users ",
            data:alluser
        })
    } catch (error) {
       console.log(error) 
    }

})








export default userroute