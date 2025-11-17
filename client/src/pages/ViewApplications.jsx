import React from "react";
import { assets, viewApplicationsPageData } from "../assets/assets";

const ViewApplications = () => {
    return (
        <div className="container mx-auto p-6">
            <table className="w-full bg-white border border-gray-200 rounded-lg text-sm">
                <thead>
                    <tr className="border-b">
                        <th className="py-3 px-4 text-left">#</th>
                        <th className="py-3 px-4 text-left">User name</th>
                        <th className="py-3 px-4 text-left">Job Title</th>
                        <th className="py-3 px-4 text-left">Location</th>
                        <th className="py-3 px-4 text-left">Resume</th>
                        <th className="py-3 px-4 text-left">Action</th>
                    </tr>
                </thead>

                <tbody>
                    {viewApplicationsPageData.map((applicant, index) => (
                        <tr key={index} className="border-b hover:bg-gray-50">
                            <td className="py-3 px-4">{index + 1}</td>

                            <td className="py-3 px-4 flex items-center gap-3">
                                <img
                                    className="w-10 h-10 rounded-full"
                                    src={applicant.imgSrc}
                                    alt=""
                                />
                                <span>{applicant.name}</span>
                            </td>

                            <td className="py-3 px-4">{applicant.jobTitle}</td>

                            <td className="py-3 px-4">{applicant.location}</td>

                            <td className="py-3 px-4">
                                <a
                                    href={applicant.resume}
                                    target="_blank"
                                    className="bg-blue-50 text-blue-600 px-3 py-1 rounded inline-flex items-center gap-2"
                                >
                                    Resume
                                    <img
                                        src={assets.resume_download_icon}
                                        className="w-4 h-4"
                                        alt=""
                                    />
                                </a>
                            </td>

                            {/* ACTION MENU */}
                            <td className="py-3 px-4 relative">
                                <div className="relative group inline-block">
                                    <button className="text-gray-600 text-xl px-2">⋯</button>

                                    {/* Dropdown */}
                                    <div className="hidden group-hover:block absolute right-0 top-full mt-2 w-32 bg-white border border-gray-200 rounded-lg shadow-md">
                                        <button className="block w-full text-left px-4 py-2 text-blue-600 hover:bg-gray-100">
                                            Accept
                                        </button>
                                        <button className="block w-full text-left px-4 py-2 text-red-500 hover:bg-gray-100">
                                            Reject
                                        </button>
                                    </div>
                                </div>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default ViewApplications;
