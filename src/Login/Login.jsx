import React from "react";
import { FaGoogle } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";
import Navbar from "../components/Navbar/Navbar";
import Glow from "../components/Glow/Glow.jsx"

export default function Login() {
  return (
    <div className="bg-[#080620]">
      <Navbar/>
      <Glow/>
      <div className="min-h-screen flex flex-col lg:flex-row items-center justify-center gap-6 p-4 mt-10">
    
        <div className="backdrop-blur-lg bg-white/10 border border-white/20 shadow-2xl w-full max-w-md px-6 sm:px-10 py-8 rounded-2xl">
          
          <h2 className="text-2xl sm:text-3xl text-white text-center mb-6">
            Welcome to Cryx
          </h2>

          <form className="space-y-5">
            
            {/* Email */}
            <div>
              <label className="text-sm text-gray-200">Email</label>
              <input
                type="email"
                placeholder="email"
                className="w-full mt-1 px-4 py-2 rounded-lg bg-gray-700 border border-gray-500 focus:outline-none"
              />
            </div>

            {/* Password */}
            <div>
              <label className="text-sm text-gray-200">Password</label>
              <input
                type="password"
                placeholder="password"
                className="w-full mt-1 px-4 py-2 rounded-lg bg-gray-700 border border-gray-500 focus:outline-none"
              />
            </div>

            {/* Button */}
            <button className="w-full py-2 rounded-lg bg-blue-400 hover:bg-blue-500 transition cursor-pointer">
              Sign In
            </button>
          </form>

          {/* Divider */}
          <div className="my-6 flex items-center">
            <div className="flex-grow h-px bg-gray-300/30"></div>
            <span className="px-3 text-gray-200 text-sm">OR</span>
            <div className="flex-grow h-px bg-gray-300/30"></div>
          </div>

          {/* Social */}
          <div className="flex flex-col sm:flex-row gap-3">
            
            <button className="flex-1 bg-gray-700 rounded-lg hover:bg-gray-500 transition py-2">
              <span className="flex justify-center items-center gap-2">
                <FaGoogle /> Google
              </span>
            </button>

            <button className="flex-1 bg-gray-700 rounded-lg hover:bg-gray-500 transition py-2">
              <span className="flex justify-center items-center gap-2">
                <FaGithub /> GitHub
              </span>
            </button>

          </div>

          {/* Signup */}
          <p className="text-center text-gray-200 mt-6 text-sm">
            Don’t have an account?{" "}
            <span className="cursor-pointer text-blue-400 hover:text-blue-300">
              Sign up
            </span>
          </p>
        </div>

      </div>
    </div>
    
  );
}