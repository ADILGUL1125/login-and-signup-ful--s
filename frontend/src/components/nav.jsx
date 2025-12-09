import React from 'react'
import{Link, Navigate, useNavigate} from "react-router"
import useauth from '../authstore'
import cookie from "js-cookie"

const Nav = () => {
let navigate =useNavigate()

  let auth = useauth((state)=>state.user)
  return (
    <nav className="bg-white shadow-md">
      {auth?
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo/Brand */}
          <div className="flex-shrink-0">
            <h1 className="text-2xl font-bold text-blue-600">Logo</h1>
          </div>

          {/* Right side - Login and Signup Buttons */}
          <div className="flex gap-4">
          <Link to={"/"}>
            <button className="px-4 py-2 text-white bg-blue-600 rounded-lg  font-medium transition">
              dashbord
            </button>
          
          </Link>
            <Link to={"/users"}>
            <button className="px-4 py-2 text-white bg-blue-600 rounded-lg  font-medium transition">
              users
            </button>
          
          </Link>
          
                    <button
                      onClick={() => {
                        cookie.remove('token');
                        useauth.setState({ user: null });
                        navigate('/login');
                      }}
                      className="p-2 text-white text-lg font-bold backdrop-blur-sm bg-red-500 rounded-lg "
                    >
                      Logout
                    </button>
                  
          </div>
        </div>
      </div>
    
    :<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo/Brand */}
          <div className="flex-shrink-0">
            <h1 className="text-2xl font-bold text-blue-600">Logo</h1>
          </div>

          {/* Right side - Login and Signup Buttons */}
          <div className="flex gap-4">
          <Link to={"/login"}>
            <button className="px-4 py-2 text-white bg-blue-600 rounded-lg  font-medium transition">
              Login
            </button>
          
          </Link>
            <Link to={"/register"}>
            <button className="px-4 py-2 text-white bg-blue-600 rounded-lg  font-medium transition">
              Signup
            </button>
          
          </Link>
          </div>
        </div>
      </div>}
    </nav>
  )
}

export default Nav