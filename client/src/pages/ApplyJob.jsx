import React, { useContext, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom';
import { AppContext } from '../context/AppContext';

const ApplyJob = () => {
    const { id } = useParams();
    const [JobData, setJobData] = useState(null);
    const { jobs } = useContext(AppContext);

    const fetchJob = async () => {
        const data = jobs.filter(job => job._id === Number(id));
        if (data.length !== 0) {
            setJobData(data[0]);
            console.log(data[0]);
        } else {
            console.log("No job found with ID:", id);
        }
    };

    useEffect(() => {
        fetchJob();
    }, [id, jobs]);

    return (
        <div>

        </div>
    );
};

export default ApplyJob;
