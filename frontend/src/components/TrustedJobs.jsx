import React, { useEffect, useState } from 'react'
import TrustedJobCard from './TrustedJobCard'
import axios from 'axios'
import { JOB_API_END_POINT } from '@/utils/constant'
import { Button } from './ui/button'

const TrustedJobs = () => {
  const [jobs, setJobs] = useState([]);
  const [showAll, setShowAll] = useState(false);
  const INITIAL_COUNT = 6;

  useEffect(()=>{
    const load = async () => {
      try {
        const res = await axios.get(`${JOB_API_END_POINT}/trusted`);
        if (res.data?.success) setJobs(res.data.jobs || []);
      } catch (e) { console.log(e); }
    };
    load();
  },[]);

  const displayed = showAll ? jobs : jobs.slice(0, INITIAL_COUNT);
  const canToggle = jobs.length > INITIAL_COUNT;

  return (
    <div className='max-w-7xl mx-auto my-16 px-4'>
      <div className='flex items-center justify-between'>
        <h1 className='text-2xl md:text-3xl font-bold'>Trusted Platform Jobs</h1>
        <span className='text-sm text-green-700 font-medium'>Verified sources</span>
      </div>
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 my-6'>
        {displayed.map((job)=> (
          <TrustedJobCard key={job._id} job={job} />
        ))}
      </div>
      {canToggle && (
        <div className='flex justify-center'>
          <Button variant="outline" onClick={() => setShowAll(!showAll)}>
            {showAll ? 'Show less' : 'Show more'}
          </Button>
        </div>
      )}
    </div>
  )
}

export default TrustedJobs
