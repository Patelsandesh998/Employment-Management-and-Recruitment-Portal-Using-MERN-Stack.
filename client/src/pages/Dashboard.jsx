import React from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { assets } from "../assets/assets";

const Dashboard = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen">

            {/* NAVBAR */}
            <div className="shadow py-4 bg-white">
                <div className="px-5 flex justify-between items-center">

                    {/* Logo */}
                    <img
                        onClick={() => navigate("/")}
                        className="max-sm:w-32 cursor-pointer"
                        src={assets.logo}
                        alt=""
                    />

                    {/* Right Side */}
                    <div className="flex items-center gap-3">
                        <p className="max-sm:hidden">Welcome!, CodeVerse</p>

                        {/* Profile dropdown */}
                        <div className="relative group">
                            <img
                                className="w-8 border rounded-full cursor-pointer"
                                src={assets.company_icon}
                                alt=""
                            />

                            <div className="absolute hidden group-hover:block top-0 right-0 z-10 text-black rounded pt-12">
                                <ul className="list-none m-0 p-2 bg-white rounded-md border text-sm">
                                    <li className="py-1 px-2 cursor-pointer pr-10">
                                        Logout
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Horizontal Line */}
                <div className="w-full h-[1px] bg-gray-300 mt-4"></div>
            </div>


            <div className="flex">

                {/* Responsive Sidebar */}
                <div className="
                    min-h-screen border-r-2
                    w-20 sm:w-40 md:w-56 lg:w-64
                    p-3 sm:p-4 md:p-5
                ">
                    <ul className="flex flex-col gap-4 text-gray-800">

                        <NavLink
                            className={({ isActive }) =>
                                `flex items-center gap-3 p-3 hover:text-blue-600 hover:bg-gray-100 
                                ${isActive ? "bg-blue-100 border-r-4 border-blue-500" : ""}`
                            }
                            to="/dashboard/add-job"
                        >
                            <img className="w-6" src={assets.add_icon} alt="" />
                            <p className="hidden sm:block">Add Job</p>
                        </NavLink>

                        <NavLink
                            className={({ isActive }) =>
                                `flex items-center gap-3 p-3 hover:text-blue-600 hover:bg-gray-100 
                                ${isActive ? "bg-blue-100 border-r-4 border-blue-500" : ""}`
                            }
                            to="/dashboard/manage-jobs"
                        >
                            <img className="w-6" src={assets.home_icon} alt="" />
                            <p className="hidden sm:block">Manage Jobs</p>
                        </NavLink>

                        <NavLink
                            className={({ isActive }) =>
                                `flex items-center gap-3 p-3 hover:text-blue-600 hover:bg-gray-100 
                                ${isActive ? "bg-blue-100 border-r-4 border-blue-500" : ""}`
                            }
                            to="/dashboard/view-applications"
                        >
                            <img className="w-6" src={assets.person_tick_icon} alt="" />
                            <p className="hidden sm:block">View Applications</p>
                        </NavLink>

                    </ul>
                </div>

                {/* Content */}
                <div className="flex-1 p-4 sm:p-6">
                    <Outlet />
                </div>

            </div>

        </div>
    );
};

export default Dashboard;
