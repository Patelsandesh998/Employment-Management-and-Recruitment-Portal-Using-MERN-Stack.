import React from 'react'
import { assets } from '../assets/assets'

const Navbar = () => {
  return (
    <div className="shadow py-4">
      <div className="container px-4 2xl:px-20 mx-auto flex justify-between items-center">
        {/* Logo on the left */}
        <img src={assets.logo} alt="Logo" className="h-10" />

        {/* Buttons on the right */}
        <div className="flex items-center space-x-4">
          <button className="bg-gray-200 px-4 py-2 rounded-lg hover:bg-gray-300">
            Recruiter Login
          </button>
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
            Login
          </button>
        </div>
      </div>
    </div>
  )
}

export default Navbar
