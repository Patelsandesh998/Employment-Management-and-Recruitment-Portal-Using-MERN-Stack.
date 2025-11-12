import React, { useContext, useRef } from 'react';
import { assets } from '../assets/assets';
import { AppContext } from '../context/AppContext';

const Hero = () => {
  const { setSearchFilter, setIsSearched } = useContext(AppContext);
  const titleRef = useRef(null);
  const locationRef = useRef(null);

  const onSearch = () => {
    setSearchFilter({
      title: titleRef.current.value,
      location: locationRef.current.value
    });
    setIsSearched(true);
    console.log({
      title: titleRef.current.value,
      location: locationRef.current.value
    });
  };

  return (
    <div className="bg-gray-50 py-12 sm:py-16">
      <div className="container mx-auto px-4 text-center rounded-lg py-10 sm:py-14 bg-gradient-to-r from-teal-300 via-teal-500 to-teal-900">
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
          Over 10,000+ Jobs to Apply
        </h2>

        <p className="text-gray-100 max-w-2xl mx-auto mb-8 text-lg sm:text-xl font-semibold">
          Your next big career move starts right here — explore the best job
          opportunities and take the first step toward your future!
        </p>

        {/* Search Inputs */}
        <div className="flex justify-center flex-wrap gap-4 sm:gap-6">
          {/* Job Search Box */}
          <div className="flex items-center bg-white shadow-md rounded-lg px-4 py-2 w-full max-w-md">
            <img
              src={assets.search_icon}
              alt="Search Icon"
              className="w-5 h-5 text-gray-400 mr-2"
            />
            <input
              type="text"
              placeholder="Search for jobs"
              className="text-gray-700 text-sm sm:text-base p-2 w-full outline-none"
              ref={titleRef}
            />
            <button
              onClick={onSearch}
              className="bg-[#0066B2] text-white px-4 py-2 hover:bg-[#004C8C] transition text-base font-semibold rounded-lg"
            >
              Search
            </button>
          </div>

          {/* Location Search Box */}
          <div className="flex items-center bg-white shadow-md rounded-lg px-4 py-2 w-full max-w-md">
            <img
              src={assets.location_icon}
              alt="Location Icon"
              className="w-5 h-5 text-gray-400 mr-2"
            />
            <input
              type="text"
              placeholder="Search for location"
              className="text-gray-700 text-sm sm:text-base p-2 w-full outline-none"
              ref={locationRef}
            />
            <button
              onClick={onSearch}
              className="bg-[#0066B2] text-white px-4 py-2 hover:bg-[#004C8C] transition text-base font-semibold rounded-lg"
            >
              Search
            </button>
          </div>
        </div>
      </div>

      {/* Trusted Companies Section */}
      <div className="container mx-auto px-4 mt-6 sm:mt-8">
        <div className="border border-gray-300 shadow-sm bg-white rounded-md py-5 sm:py-6">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 flex-wrap text-center">
            <p className="font-bold text-gray-800 text-base sm:text-lg">
              Trusted by:
            </p>

            <div className="flex justify-center items-center gap-5 sm:gap-10 flex-wrap">
              <img
                src={assets.microsoft_logo}
                alt="Microsoft"
                className="h-8 sm:h-10 w-auto"
              />
              <img
                src={assets.samsung_logo}
                alt="Samsung"
                className="h-8 sm:h-10 w-auto"
              />
              <img
                src={assets.amazon_logo}
                alt="Amazon"
                className="h-8 sm:h-10 w-auto"
              />
              <img
                src={assets.adobe_logo}
                alt="Adobe"
                className="h-8 sm:h-10 w-auto"
              />
              <img
                src={assets.walmart_logo}
                alt="Walmart"
                className="h-8 sm:h-10 w-auto"
              />
              <img
                src={assets.cognizant_logo}
                alt="Cognizant"
                className="h-14 sm:h-16 w-auto"
              />
              <img
                src={assets.hpe_logo}
                alt="HPE"
                className="h-14 sm:h-16 w-auto"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
