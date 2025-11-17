import React, { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import { assets, manageJobsData } from "../assets/assets";
import moment from "moment";
import Footer from "../components/Footer";

const appliedJobs = [
    { jobId: 1, status: "accepted" },
    { jobId: 2, status: "pending" },
    { jobId: 5, status: "rejected" },
    { jobId: 9, status: "accepted" },
    { jobId: 14, status: "pending" },
];

const Application = () => {
    const [isEdit, setIsEdit] = useState(false);
    const [resume, setResume] = useState(null);
    const [jobApplied, setJobApplied] = useState([]);

    useEffect(() => {

        const filteredJobs = appliedJobs.map((applied) => {
            const jobData = manageJobsData.find((job) => job._id === applied.jobId);
            return { ...jobData, status: applied.status };
        });

        setJobApplied(filteredJobs);
    }, []);


    const getStatusBadge = (status) => {
        if (status === "accepted")
            return <span className="px-3 py-1 text-green-700 bg-green-100 rounded-lg">Accepted</span>;
        if (status === "pending")
            return <span className="px-3 py-1 text-yellow-700 bg-yellow-100 rounded-lg">Pending</span>;
        if (status === "rejected")
            return <span className="px-3 py-1 text-red-700 bg-red-100 rounded-lg">Rejected</span>;
    };

    return (
        <>
            <Navbar />
            <div className="container px-4 min-h-[65vh] 2xl:px-20 mx-auto my-10">
                <h2 className="text-xl font-semibold">Your Resume</h2>


                <div className="mb-6 mt-3">
                    {isEdit ? (
                        <>
                            <label
                                className="flex items-center gap-2 cursor-pointer"
                                htmlFor="resumeUpload"
                            >
                                <p className="bg-blue-100 text-blue-600 px-4 py-2 rounded-lg">
                                    Select Resume
                                </p>

                                <input
                                    id="resumeUpload"
                                    onChange={(e) => setResume(e.target.files[0])}
                                    accept="application/pdf"
                                    type="file"
                                    hidden
                                />

                                <img
                                    src={assets.profile_upload_icon}
                                    alt=""
                                    className="w-6 h-6"
                                />
                            </label>

                            <button
                                onClick={() => setIsEdit(false)}
                                className="bg-green-100 border border-green-400 rounded-lg px-4 py-2 mt-2"
                            >
                                Save
                            </button>
                        </>
                    ) : (
                        <div className="flex gap-2">
                            <a
                                className="bg-blue-100 text-blue-600 px-4 py-2 rounded-lg"
                                href=""
                            >
                                Resume
                            </a>

                            <button
                                onClick={() => setIsEdit(true)}
                                className="text-gray-500 border border-gray-300 rounded-lg px-4 py-2"
                            >
                                Edit
                            </button>
                        </div>
                    )}

                    {/* Jobs Applied Section */}
                    <div className="mt-6">
                        <h2 className="text-xl font-semibold mb-3">Jobs Applied</h2>
                        <table className="min-w-full bg-white border border-gray-200 rounded-xl shadow-md overflow-hidden">
                            <thead className="bg-gray-100 border-b">
                                <tr className="border-b">
                                    <th className="py-3 font-semibold border-b text-left">Company</th>
                                    <th className="py-3 font-semibold border-b text-left">Job Title</th>
                                    <th className="py-3 font-semibold border-b text-left max-sm:hidden">Location</th>
                                    <th className="py-3 font-semibold border-b text-left max-sm:hidden">Date</th>
                                    <th className="py-3 font-semibold border-b text-left">Status</th>
                                </tr>
                            </thead>

                            <tbody>
                                {jobApplied.length > 0 ? (
                                    jobApplied.map((job, index) => (
                                        <tr key={index} className="border-b align-top">

                                            <td className="py-4 flex items-start gap-3">
                                                <img src={job.logo} className="w-8 h-8" alt="" />
                                                <span className="font-medium">{job.company}</span>
                                            </td>

                                            <td className="py-4 px-4 border-b">{job.title}</td>

                                            <td className="py-4 px-4 border-b">{job.location}</td>

                                            <td className="py-4 px-4 border-b">
                                                {moment(job.date).format("MMM DD, YYYY")}
                                            </td>

                                            <td className="py-4 px-4  border-b">
                                                {getStatusBadge(job.status)}
                                            </td>

                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="5" className="py-4 text-center text-gray-500">
                                            No jobs applied yet
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>

                </div>
            </div>
            <Footer />
        </>

    );
};

export default Application;
