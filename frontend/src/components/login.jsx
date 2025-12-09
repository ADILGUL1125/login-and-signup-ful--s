import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import Nav from './nav.jsx'
import { useForm } from "react-hook-form"
import * as yup from "yup"
import { yupResolver } from "@hookform/resolvers/yup"
import axios from "axios"
import Toast from './errortost.jsx'
import cookie from "js-cookie"
import { Navigate } from 'react-router'
import useauth from '../authstore.js'
const Login = () => {
  const updateuserins = useauth((state)=>state.updateuser)
  let navigate = useNavigate()
  let [error,seterror]=useState(null)
   let [s,sets]=useState(null)
let [loding, setloding]=useState(false)
 const loginschema = yup.object({
    email: yup.string().required("Email is required")
      .email("Enter a valid email address").transform((value) => value.toLowerCase()),
    password: yup.string().required("Password is required")
    .min(6, "Password must be at least 6 characters")
    .max(20, "Password must be at most 20 characters")
  });

 const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(loginschema),
    mode: "onChange",
  });

  let loginsubmitdata = async(data)=>{
        setloding(true)
        // console.log(data);
        

       
        try {
          let responce = await axios.post('http://localhost:3000/auth/login',data)
          // console.log(responce.data.token)
          cookie.set("token" ,responce.data.token)
          updateuserins(responce.data.data)
          if(responce.data.message === "succesfully login"){
            sets("succesfully login")
            setTimeout(()=>{
              sets(null)
            },50)

            setloding(false)
            navigate('/')
            
          }else{
            seterror(responce.data.message)
            setTimeout(()=>{
              seterror(null)
            },50)
            setloding(false)
          }
          
        } catch (error) {
          console.log(error);
          seterror(error.message)
          setloding(false)
          
          
        }
        
  }
  
 

  return (
    <>
   <Nav/>
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100">
       <Toast error={error} succes={s} /> 

      {/* Login Form */}
      <div className="flex items-center justify-center min-h-[calc(100vh-64px)]">
        <div className="bg-white rounded-lg shadow-lg p-8 w-full max-w-md">
          <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">Login</h2>

          <form className="space-y-4" onSubmit={handleSubmit(loginsubmitdata)}>
            {/* Email */}
            <div>
              <label className="block text-gray-700 font-medium mb-2">Email</label>
              <input
                type="email"
                name="email"
                     {...register('email')}
               
            
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                placeholder="Enter your email"
              />
               {errors.email && <p className="text-red-500">
                    {errors.email.message}
                </p>}
            </div>

            {/* Password */}
            <div>
              <label className="block text-gray-700 font-medium mb-2">Password</label>
              <input
                type="password"
                name="password"
                   {...register('password')}
                
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                placeholder="Enter your password"
              />
               {errors.password && <p className="text-red-500">
                    {errors.password.message}
                </p>}
            </div>

            {/* Login Button */}
            <button
            disabled={loding}
              type="submit"
              className="w-full bg-blue-600 text-white py-2 rounded-lg font-medium hover:bg-blue-700 transition mt-6"
            >
              {loding? "loging in ...": "login"}
            </button>
          </form>

          {/* Register Link */}
          <p className="text-center text-gray-600 mt-4">
            Don't have an account?
            <Link to="/register" className="text-blue-600 font-medium hover:underline">
              Register here
            </Link>
          </p>
        </div>
      </div>
    </div>
   </>
  )
}

export default Login