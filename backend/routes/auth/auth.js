import express from "express";
import mongoose from "mongoose";
import bcrypt from "bcrypt";
import joi from "joi";
import jwt from "jsonwebtoken";
import "dotenv/config";
import account from "../../modals/account/account.js";

const authroutes = express.Router();

let registerschema = joi.object({
  name: joi.string().required().min(3).message({
    "string.base":"name must be a string",
    "string.empty":"nem must be required",  
    "string.min": "First name must be at least 3 characters",
        "string.pattern.base": "name must contain only letters",
  }),
  age: joi.number().required().positive().min(18).max(45).message({
    "number.base": "Age must be a number",
        "number.integer": "Age must be an integer",
        "number.positive": "Age must be positive",
        "number.max": "Age must be less than or equal to 45",
        "any.required": "Age is required"
  }),
  email: joi.string().required().email().message({
    "string.email": "Enter a valid email address",
        "any.required": "Email is required"
  }),
  password: joi
    .string()
    .required().min(6).max(20).message({
      "string.min": "Password must be at least 6 characters",
        "string.max": "Password must be at most 20 characters",
        "any.required": "Password is required"
    })
    
});
let loginschema = joi.object({
  email: joi.string().required().email().message({
     "string.email": "Enter a valid email address",
        "any.required": "Email is required"
  }),
  password: joi
    .string()
    .required()
    .min(6).max(20)
    .message({
      "string.min": "Password must be at least 6 characters",
        "string.max": "Password must be at most 20 characters",
        "any.required": "Password is required"
    }),
});

authroutes.post("/register", async (req, res) => {
  // register user
  try {
    let { name, age, email, password } = req.body;

    let { error, value } = registerschema.validate(req.body);
    if (error) {
      // console.log(error.details[0].message)
      throw new Error(error.details[0].message);
    }
    let finduser = await account.findOne({ email: email });
    // console.log(finduser);

    if (finduser) {
      return res.status(409).json({
        message: "User with this email already exists",
      });
    }

    let saltround = 10;
    let hashpassword = await bcrypt.hash(password, saltround);
    // console.log(hashpassword);

    let newAccount = new account({ ...req.body, password: hashpassword });
    await newAccount.save();
    let createdtoken = jwt.sign(
      {
        name: name,
        age: age,
        email: email,
      },
      process.env.JWT_SECRET
    );
    // console.log(createdtoken);
    res.json({
      message: "accoun created sussesfully",
      data: {
        name: name,
        age: age,
        email: email,
      },
      tocken: createdtoken,
    });
  } catch (error) {
    console.log(error);
    
    res.json({
      anyerror :error.message,
      message: "error tpo create accountt",
    });
  }
});

//login user
authroutes.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    let {error,value}=loginschema.validate(req.body)
    if(error){
        throw new Error(error.details[0].message)
    };
    let finduser = await account.findOne({ email });
    if (!finduser) {
      return res.json({
        message: "we dont have your login credintional ",
      });
    }
    console.log(finduser);

    //to check password in db 
    const checkpassword = await bcrypt.compare(password,finduser.password);
    // console.log(checkpassword);
    if (!checkpassword) {
      return res.json({
        message: "invalid password !",
      });
    }
    let createlogintoken=jwt.sign({
        name:finduser.name,
        age:finduser.age,
        email:email

    },
    process.env.JWT_SECRET,{expiresIn:"1h"})
    // console.log(createlogintoken)
    res.json({
      message: "succesfully login",
      data: {
        email:email
      },
      token:createlogintoken
    });
  } catch (error) {
    console.log(error);
    res.json({
      anyerror:error.message,
      message: "something wrong in login ",
    });
  }
});
authroutes.get('/user',(req,res)=>{
try {
  let token =req.headers.authorization.split(' ')[1];
  // console.log(token)
if(!token){
   return res.json({
      message:"token not provided",

  })

}

const decode = jwt.verify(token,process.env.JWT_SECRET)
if(!decode){
  return res.json({
    message:"invalid token "
  })
}
console.log("decoded token ", decode)
res.json({
  message: "tokemn is valid ",
  data:decode
}) 
} catch (error) {
  console.log(error)
   res.status(500).send({ message: 'Internal server error', error: error.message });
}
})

export default authroutes;
