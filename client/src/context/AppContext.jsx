import React, { createContext, useState, useEffect } from "react";
import { manageJobsData } from "../assets/assets"; // static jobs

export const AppContext = createContext();

export const AppContextProvider = ({ children }) => {
  const [jobs, setJobs] = useState([]);
  const [searchFilter, setSearchFilter] = useState({ title: "", location: "" });
  const [isSearched, setIsSearched] = useState(false);

  const fetchJobs = async () => {
    setJobs(manageJobsData);
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  return (
    <AppContext.Provider
      value={{
        jobs,
        setJobs,
        searchFilter,
        setSearchFilter,
        isSearched,
        setIsSearched,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};
