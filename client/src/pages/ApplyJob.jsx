import React, { useContext, useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { AppContext } from '../context/AppContext';
import Loading from '../components/Loading';
import Navbar from '../components/Navbar';
import { assets } from '../assets/assets';
import moment from 'moment';
import JobCard from '../components/JobCard';
import Footer from '../components/Footer';

const ApplyJob = () => {
    const { id } = useParams();
    const [JobData, setJobData] = useState(null);
    const { jobs } = useContext(AppContext);

    useEffect(() => {
        if (Array.isArray(jobs) && jobs.length > 0) {
            const job = jobs.find(j => String(j._id) === String(id));
            if (job) setJobData(job);
        }
    }, [id, jobs]);

    return JobData ? (
        <>
            <Navbar />

            <div className="p-6 flex flex-col lg:flex-row gap-10">

                {/* LEFT SECTION */}
                <div className="w-full lg:w-2/3">

                    {/* JOB HEADER */}
                    <div className="bg-[#f5f8ff] border border-blue-200 rounded-xl p-6 flex justify-between items-center mb-10">
                        <div className="flex items-center gap-4">
                            <img
                                src={JobData.logo || assets.company_icon}
                                alt="company"
                                className="w-14 h-14 rounded-lg"
                            />

                            <div>
                                <h1 className="text-2xl font-semibold">{JobData.title}</h1>

                                <div className="flex items-center gap-4 text-gray-600 mt-2">
                                    <span className="flex items-center gap-1">
                                        <img src={assets.suitcase_icon} className="w-4" />
                                        {JobData.company}
                                    </span>

                                    <span className="flex items-center gap-1">
                                        <img src={assets.location_icon} className="w-4" />
                                        {JobData.location}
                                    </span>

                                    <span className="flex items-center gap-1">
                                        <img src={assets.person_icon} className="w-4" />
                                        {JobData.level}
                                    </span>

                                    <span className="flex items-center gap-1">
                                        <img src={assets.money_icon} className="w-4" />
                                        CTC: {JobData.ctc || "Not mentioned"}
                                    </span>
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-col items-end text-sm">
                            <button className="bg-blue-600 text-white px-6 py-2 rounded-lg">
                                Apply now
                            </button>
                            <span className="text-gray-500 text-sm mt-2">
                                Posted {moment(JobData.date).fromNow()}
                            </span>
                        </div>
                    </div>

                    {/* JOB DESCRIPTION */}
                    <h2 className="text-xl font-bold mb-4">Job description</h2>
                    <div
                        className="rich-text mb-10"
                        dangerouslySetInnerHTML={{ __html: JobData.description }}
                    />

                    {/* RESPONSIBILITIES */}
                    <h2 className="text-xl font-bold mb-4">Key Responsibilities</h2>
                    <div
                        className="rich-text mb-10"
                        dangerouslySetInnerHTML={{ __html: JobData.responsibilities }}
                    />

                    {/* SKILLS */}
                    <h2 className="text-xl font-bold mb-4">Skills Required</h2>
                    <div
                        className="rich-text mb-10"
                        dangerouslySetInnerHTML={{ __html: JobData.skills }}
                    />

                    <button className="bg-blue-600 text-white px-6 py-2 rounded-lg mt-4">
                        Apply now
                    </button>
                </div>


                {/* RIGHT SECTION — MORE JOBS */}
                <div className="w-full lg:w-1/3 mt-8 lg:mt-0 lg:ml-8 space-y-5">
                    <h2 className="text-lg font-semibold mb-4">
                        More jobs from {JobData.company}
                    </h2>

                    <div className="flex flex-col gap-6">
                        {jobs
                            .filter(job => job._id !== JobData._id && job.company === JobData.company)
                            .slice(0, 4)
                            .map((job, index) => (
                                <JobCard key={index} job={job} />
                            ))}
                    </div>
                </div>
            </div>
            <Footer />
        </>
    ) : (
        <Loading />
    );
};

export default ApplyJob;
