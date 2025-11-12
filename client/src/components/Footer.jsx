import React from 'react'
import { assets } from '../assets/assets'

const Footer = () => {
    return (
        <footer className="border-t border-gray-200 py-6 mt-20">
            <div className="container px-4 2xl:px-20 mx-auto flex flex-wrap items-center justify-between gap-6">

                {/* ---------- Left: Logo ---------- */}
                <div className="flex items-center gap-2">
                    <img src={assets.logo} alt="Logo" className="w-10 h-10 object-contain" />
                    <h2 className="text-2xl font-semibold text-gray-800">
                        Insider<span className="text-blue-600">Jobs</span>
                    </h2>
                </div>

                {/* ---------- Middle: Copyright ---------- */}
                <p className="text-center text-gray-600 text-lg sm:text-xl font-medium flex-1 min-w-[200px]">
                    © {new Date().getFullYear()} <span className="font-semibold text-gray-800">SandeshPatel.dev</span> | All Rights Reserved
                </p>

                {/* ---------- Right: Social Icons ---------- */}
                <div className="flex items-center gap-5">
                    <a href="#" className="border border-gray-300 p-3 rounded-full hover:bg-gray-100 transition duration-300">
                        <img src={assets.facebook_icon} alt="Facebook" className="w-10 h-10" />
                    </a>
                    <a href="#" className="border border-gray-300 p-3 rounded-full hover:bg-gray-100 transition duration-300">
                        <img src={assets.twitter_icon} alt="Twitter" className="w-10 h-10" />
                    </a>
                    <a href="#" className="border border-gray-300 p-3 rounded-full hover:bg-gray-100 transition duration-300">
                        <img src={assets.instagram_icon} alt="Instagram" className="w-10 h-10" />
                    </a>
                </div>
            </div>
        </footer>
    )
}

export default Footer
