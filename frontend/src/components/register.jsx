import React, { useState } from 'react'
import { Link } from 'react-router'
import { useForm } from "react-hook-form"
import * as yup from "yup"
import { yupResolver } from "@hookform/resolvers/yup"
import axios from "axios"
import Toast from './errortost.jsx'
import Nav from './nav.jsx'


const Register = () => {
  let [error,seterror]=useState(null)
  let [s,sets]=useState(null)
  let [loding,setloding]=useState(false)

 const registerschema = yup.object().shape({
    name: yup.string().required(" Name is required").min(3, " Name must be at least 3 characters"),
   
   
    age: yup.number().required("Age is required").positive("Age must be positive").integer("Age must be an integer").min(18,"age must be 18 or gteter than")
      .max(45, "Age must be less than or equal to 45"),
    email: yup.string().required("Email is required")
      .email("Enter a valid email address") .transform((value) => value.toLowerCase()),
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
    resolver: yupResolver(registerschema),
    mode: "onChange",
  });

  let registerdatasubmit= async(dataa)=>{
    setloding(true)
    try {
      console.log(dataa);
      let responce = await axios.post('http://localhost:3000/auth/register',dataa)
      console.log(responce.data.message)
      sets(responce.data.message)
      setTimeout(() => {
        sets(null);
      }, 50);
      setloding(false)
      
    } catch (error) {
      console.log("error tp post ",error);
      seterror(error.response.data.message);
      setTimeout(() => {
        seterror(null);
      }, 50);
      setloding(false)
      // seterror(error)
      
      
    }
  }

  return (
    <>
    <Nav/>
  <div className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100">
       <Toast error={error} succes ={s} /> / 

      {/* Register Form */}
      <div className="flex items-center justify-center min-h-[calc(100vh-64px)]">
        <div className="bg-white rounded-lg shadow-lg p-8 w-full max-w-md">
          <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">Create Account</h2>

          <form  className="space-y-4"  onSubmit={handleSubmit(registerdatasubmit)}>
            {/* Username */}
            <div>
              <label className="block text-gray-700 font-medium mb-2">Name</label>
              <input
                type="text"
                name="name"
                {...register('name')}
                
               
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                placeholder="Enter username"
               
              />
               {errors.name && <p className="text-red-500">
                    {errors.name.message}
                </p>}
            </div>

            {/* Email */}
            <div>
              <label className="block text-gray-700 font-medium mb-2">Email</label>
              <input
                type="email"
                name="email"
                 {...register('email')}
               
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                placeholder="Enter email"
                 
              />
               {errors.email && <p className="text-red-500">
                    {errors.email.message}
                </p>}
            </div>

            {/* Age */}
            <div>
              <label className="block text-gray-700 font-medium mb-2">Age</label>
              <input
                type="number"
                name="age"
                    {...register('age')}
               
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600"
                placeholder="Enter age"

              />
               {errors.age && <p className="text-red-500">
                    {errors.age.message}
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
                placeholder="Enter password"
              />
              {errors.password && <p className="text-red-500">
                    {errors.password.message}
                </p>}
            </div>

            {/* Register Button */}
            <button
            disabled={loding}
              type="submit"
              className="w-full bg-blue-600 text-white py-2 rounded-lg font-medium hover:bg-blue-700 transition mt-6"
            >
              {loding?"creating account ...":"register"}
            </button>
          </form>

          {/* Login Link */}
          <p className="text-center text-gray-600 mt-4">
            Already have an account?
            <Link to="/login" className="text-blue-600 font-medium hover:underline">
              Login here
            </Link>
          </p>
        </div>
      </div>
    </div>    
    </>
    
  )
}

export default Register