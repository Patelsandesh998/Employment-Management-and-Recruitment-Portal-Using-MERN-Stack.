import React, { useContext, useEffect, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { assets, JobCategories, JobLocations } from '../assets/assets';
import JobCard from '../components/JobCard';

const JobListing = () => {
    const { isSearched, searchFilter, setSearchFilter, jobs } = useContext(AppContext);
    const [showFilter, setShowFilter] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    const jobsPerPage = 6;

    const [selectedCategories, setSelectedCategories] = useState([]);
    const [selectedLocations, setSelectedLocations] = useState([]);
    const [filteredJobs, setFilteredJobs] = useState(jobs);

    const handleCategoriesChange = (category) => {
        setSelectedCategories((prev) =>
            prev.includes(category)
                ? prev.filter((c) => c !== category)
                : [...prev, category]
        );
    };

    const handleLocationChange = (location) => {
        setSelectedLocations((prev) =>
            prev.includes(location)
                ? prev.filter((c) => c !== location)
                : [...prev, location]
        );
    };

    useEffect(() => {
        const matchesCategory = (job) =>
            selectedCategories.length === 0 || selectedCategories.includes(job.category);

        const matchesLocation = (job) =>
            selectedLocations.length === 0 || selectedLocations.includes(job.location);

        const matchesTitle = (job) =>
            searchFilter.title === '' ||
            job.title.toLowerCase().includes(searchFilter.title.toLowerCase());

        const filtered = jobs.filter(
            (job) => matchesCategory(job) && matchesLocation(job) && matchesTitle(job)
        );

        setFilteredJobs(filtered);
        setCurrentPage(1); // ✅ Reset to first page when filters or search change
    }, [selectedCategories, selectedLocations, searchFilter, jobs]);

    // Pagination logic
    const indexOfLastJob = currentPage * jobsPerPage;
    const indexOfFirstJob = indexOfLastJob - jobsPerPage;
    const currentJobs = filteredJobs.slice(indexOfFirstJob, indexOfLastJob);
    const totalPages = Math.ceil(filteredJobs.length / jobsPerPage);

    const goToPage = (pageNumber) => {
        if (pageNumber >= 1 && pageNumber <= totalPages) {
            setCurrentPage(pageNumber);
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    };

    return (
        <div className="container 2xl:px-20 mx-auto flex flex-col lg:flex-row max-lg:space-y-8 py-8">
            {/* Sidebar */}
            <div className="w-full lg:w-1/4 bg-white px-4">
                {isSearched && (searchFilter.title !== '' || searchFilter.location !== '') && (
                    <>
                        <h3 className="font-semibold text-lg mb-4">Current Search</h3>
                        <div className="mb-4 text-gray-600 flex flex-wrap gap-2">
                            {searchFilter.title && (
                                <span className="inline-flex items-center gap-2.5 bg-blue-50 border border-blue-200 px-4 py-1.5 rounded">
                                    {searchFilter.title}
                                    <img
                                        onClick={() =>
                                            setSearchFilter((prev) => ({ ...prev, title: '' }))
                                        }
                                        className="cursor-pointer"
                                        src={assets.cross_icon}
                                        alt="Clear title filter"
                                    />
                                </span>
                            )}
                            {searchFilter.location && (
                                <span className="inline-flex items-center gap-2.5 bg-red-50 border border-red-200 px-4 py-1.5 rounded">
                                    {searchFilter.location}
                                    <img
                                        onClick={() =>
                                            setSearchFilter((prev) => ({ ...prev, location: '' }))
                                        }
                                        className="cursor-pointer"
                                        src={assets.cross_icon}
                                        alt="Clear location filter"
                                    />
                                </span>
                            )}
                        </div>
                    </>
                )}

                {/* Mobile Filter Toggle */}
                <button
                    onClick={() => setShowFilter((prev) => !prev)}
                    className="px-6 py-1.5 rounded border border-gray-400 lg:hidden"
                >
                    {showFilter ? 'Close' : 'Filters'}
                </button>

                {/* Category Filter */}
                <div className={showFilter ? '' : 'max-lg:hidden'}>
                    <h4 className="font-semibold text-lg py-4">Search by Categories</h4>
                    <ul className="space-y-4 text-gray-600">
                        {JobCategories.map((category, index) => (
                            <li className="flex gap-3 items-center" key={index}>
                                <input
                                    className="scale-125"
                                    type="checkbox"
                                    onChange={() => handleCategoriesChange(category)}
                                    checked={selectedCategories.includes(category)}
                                />
                                {category}
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Location Filter */}
                <div className={showFilter ? '' : 'max-lg:hidden'}>
                    <h4 className="font-semibold text-lg py-4 pt-14">Search by Location</h4>
                    <ul className="space-y-4 text-gray-600">
                        {JobLocations.map((location, index) => (
                            <li className="flex gap-3 items-center" key={index}>
                                <input
                                    className="scale-125"
                                    type="checkbox"
                                    onChange={() => handleLocationChange(location)}
                                    checked={selectedLocations.includes(location)}
                                />
                                {location}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>

            {/* Job Listings */}
            <section className="w-full lg:w-3/4 text-gray-800 max-lg:px-4">
                <h3 className="font-medium text-3xl py-2" id="job-list">
                    Latest Jobs
                </h3>
                <p className="mb-8">Get your desired job from top companies.</p>

                {/* Job Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                    {currentJobs.map((job, index) => (
                        <JobCard key={index} job={job} />
                    ))}
                </div>

                {/* Pagination */}
                {filteredJobs.length > 0 && (
                    <div className="flex justify-center items-center gap-2 mt-10">
                        {/* Previous Button */}
                        <button
                            onClick={() => goToPage(currentPage - 1)}
                            disabled={currentPage === 1}
                            className={`flex items-center justify-center w-8 h-8 rounded-md border transition ${currentPage === 1
                                ? 'text-gray-400 border-gray-200 cursor-not-allowed'
                                : 'hover:bg-gray-100 text-gray-700 border-gray-300'
                                }`}
                        >
                            <img src={assets.left_arrow_icon} alt="Previous" className="w-3 h-3" />
                        </button>

                        {/* Page Numbers */}
                        {Array.from({ length: totalPages }).map((_, index) => {
                            const page = index + 1;
                            if (
                                page === 1 ||
                                page === totalPages ||
                                (page >= currentPage - 1 && page <= currentPage + 2)
                            ) {
                                return (
                                    <button
                                        key={page}
                                        onClick={() => goToPage(page)}
                                        className={`w-8 h-8 rounded-md border transition ${currentPage === page
                                            ? 'bg-blue-100 text-blue-700 border-blue-400 font-semibold'
                                            : 'text-gray-700 border-gray-300 hover:bg-gray-100'
                                            }`}
                                    >
                                        {page}
                                    </button>
                                );
                            } else if (
                                (page === currentPage - 2 && page > 2) ||
                                (page === currentPage + 3 && page < totalPages - 1)
                            ) {
                                return (
                                    <span key={page} className="px-2 text-gray-500">
                                        ...
                                    </span>
                                );
                            }
                            return null;
                        })}

                        {/* Next Button */}
                        <button
                            onClick={() => goToPage(currentPage + 1)}
                            disabled={currentPage === totalPages}
                            className={`flex items-center justify-center w-8 h-8 rounded-md border transition ${currentPage === totalPages
                                ? 'text-gray-400 border-gray-200 cursor-not-allowed'
                                : 'hover:bg-gray-100 text-gray-700 border-gray-300'
                                }`}
                        >
                            <img src={assets.right_arrow_icon} alt="Next" className="w-3 h-3" />
                        </button>
                    </div>
                )}
            </section>
        </div>
    );
};

export default JobListing;
