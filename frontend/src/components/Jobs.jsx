import React, { useEffect, useState } from 'react'
import Navbar from './shared/Navbar'
import FilterCard from './FilterCard'
import Job from './Job';
import TrustedJobCard from './TrustedJobCard';
import { useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import axios from 'axios';
import { JOB_API_END_POINT } from '@/utils/constant'
import { Button } from './ui/button'

// const jobsArray = [1, 2, 3, 4, 5, 6, 7, 8];

const Jobs = () => {
    const { allJobs, searchedQuery } = useSelector(store => store.job);
    const [filterJobs, setFilterJobs] = useState(allJobs);
    const [trustedJobs, setTrustedJobs] = useState([]);
    const [filteredTrustedJobs, setFilteredTrustedJobs] = useState([]);
    const [showAllTrusted, setShowAllTrusted] = useState(false);
    const TRUSTED_INITIAL_COUNT = 6;

    // Regular jobs hide/show
    const [showAllJobs, setShowAllJobs] = useState(false);
    const JOBS_INITIAL_COUNT = 6;

    // Filter panel toggle
    const [showFilters, setShowFilters] = useState(false);

    // Geolocation state and nearest sorting toggle
    const [userLocation, setUserLocation] = useState(null); // {lat, lon}
    const [sortByNearest, setSortByNearest] = useState(false);

    // Known city coordinates for distance calculation (approximate centers)
    const locationCoords = {
        'Delhi NCR': { lat: 28.6139, lon: 77.2090 },
        'Bangalore': { lat: 12.9716, lon: 77.5946 },
        'Hyderabad': { lat: 17.3850, lon: 78.4867 },
        'Pune': { lat: 18.5204, lon: 73.8567 },
        'Mumbai': { lat: 19.0760, lon: 72.8777 },
        'Chennai': { lat: 13.0827, lon: 80.2707 },
        'Kolkata': { lat: 22.5726, lon: 88.3639 },
        'Gurgaon': { lat: 28.4595, lon: 77.0266 },
        'Noida': { lat: 28.5355, lon: 77.3910 },
        'Ahmedabad': { lat: 23.0225, lon: 72.5714 },
        'Jaipur': { lat: 26.9124, lon: 75.7873 },
    };

    const normalizeLocationKey = (loc) => {
        if (!loc || typeof loc !== 'string') return null;
        const val = loc.trim();
        // Simple normalization to match map keys
        const map = {
            'delhi': 'Delhi NCR', 'delhi ncr': 'Delhi NCR', 'ncr': 'Delhi NCR', 'new delhi': 'Delhi NCR',
            'bengaluru': 'Bangalore', 'bangalore': 'Bangalore',
            'hyd': 'Hyderabad', 'hyderabad': 'Hyderabad',
            'pune': 'Pune',
            'mumbai': 'Mumbai', 'bombay': 'Mumbai',
            'chennai': 'Chennai', 'madras': 'Chennai',
            'kolkata': 'Kolkata', 'calcutta': 'Kolkata',
            'gurgaon': 'Gurgaon', 'gurugram': 'Gurgaon',
            'noida': 'Noida',
            'ahmedabad': 'Ahmedabad',
            'jaipur': 'Jaipur'
        };
        const key = val.toLowerCase();
        return map[key] || Object.keys(locationCoords).find(k => k.toLowerCase() === key) || null;
    };

    const getCoordsForLocation = (loc) => {
        const key = normalizeLocationKey(loc);
        return key ? locationCoords[key] : null;
    };

    const haversine = (lat1, lon1, lat2, lon2) => {
        const toRad = (deg) => (deg * Math.PI) / 180;
        const R = 6371; // km
        const dLat = toRad(lat2 - lat1);
        const dLon = toRad(lon2 - lon1);
        const a = Math.sin(dLat/2)**2 + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon/2)**2;
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
        return R * c;
    };

    const distanceFromUser = (job) => {
        if (!userLocation) return Infinity;
        const coords = getCoordsForLocation(job?.location);
        if (!coords) return Infinity;
        return haversine(userLocation.lat, userLocation.lon, coords.lat, coords.lon);
    };

    const sortJobsByDistance = (arr) => {
        if (!sortByNearest || !userLocation) return arr;
        return [...arr].sort((a, b) => distanceFromUser(a) - distanceFromUser(b));
    };

    const handleDetectLocation = () => {
        if (!('geolocation' in navigator)) {
            alert('Geolocation is not supported in your browser.');
            return;
        }
        navigator.geolocation.getCurrentPosition(
            (pos) => {
                const { latitude, longitude } = pos.coords;
                setUserLocation({ lat: latitude, lon: longitude });
                setSortByNearest(true);
            },
            (err) => {
                console.log('Geolocation error', err);
                alert('Unable to retrieve your location. Please allow location access.');
            },
            { enableHighAccuracy: true, timeout: 10000, maximumAge: 600000 }
        );
    };

    const handleClearLocation = () => {
        setUserLocation(null);
        setSortByNearest(false);
    };

    useEffect(() => {
        const loadTrusted = async () => {
            try {
                const res = await axios.get(`${JOB_API_END_POINT}/trusted`);
                if (res.data?.success) {
                    setTrustedJobs(res.data.jobs || []);
                    setFilteredTrustedJobs(res.data.jobs || []);
                }
            } catch (e) { console.log(e); }
        };
        loadTrusted();
    }, []);

    useEffect(() => {
        if (searchedQuery) {
            const filteredJobs = allJobs.filter((job) => {
                return job.title.toLowerCase().includes(searchedQuery.toLowerCase()) ||
                    job.description.toLowerCase().includes(searchedQuery.toLowerCase()) ||
                    job.location.toLowerCase().includes(searchedQuery.toLowerCase())
            })
            setFilterJobs(filteredJobs)
            const tFiltered = trustedJobs.filter((job) => {
                return job.title.toLowerCase().includes(searchedQuery.toLowerCase()) ||
                    job.description.toLowerCase().includes(searchedQuery.toLowerCase()) ||
                    (job.location || '').toLowerCase().includes(searchedQuery.toLowerCase())
            })
            setFilteredTrustedJobs(tFiltered)
        } else {
            setFilterJobs(allJobs)
            setFilteredTrustedJobs(trustedJobs)
        }
    }, [allJobs, searchedQuery, trustedJobs]);

    // Removed pre-sorting displayed/canToggle declarations to avoid duplicate identifiers; now computed after sorting.

    // Derived lists, sorted by nearest (if enabled), then sliced for show more/less
    const sortedFilterJobs = sortJobsByDistance(filterJobs);
    const sortedTrustedJobs = sortJobsByDistance(filteredTrustedJobs);

    const displayedJobs = showAllJobs ? sortedFilterJobs : sortedFilterJobs.slice(0, JOBS_INITIAL_COUNT);
    const canToggleJobs = sortedFilterJobs.length > JOBS_INITIAL_COUNT;

    const displayedTrustedJobs = showAllTrusted ? sortedTrustedJobs : sortedTrustedJobs.slice(0, TRUSTED_INITIAL_COUNT);
    const canToggleTrusted = sortedTrustedJobs.length > TRUSTED_INITIAL_COUNT;

    return (
        <div>
            <Navbar />
            <div className='max-w-7xl mx-auto mt-5 px-4'>
                {/* Toolbar with toggles */}
                <div className='flex items-center justify-end gap-2 mb-3'>
                    <Button variant="outline" onClick={() => setShowFilters((prev) => !prev)}>
                        {showFilters ? 'Hide filters' : 'Show filters'}
                    </Button>
                    {!sortByNearest ? (
                        <Button onClick={handleDetectLocation}>
                            Use my location
                        </Button>
                    ) : (
                        <Button variant="destructive" onClick={handleClearLocation}>
                            Clear location
                        </Button>
                    )}
                </div>
                <div className='flex gap-5 flex-col md:flex-row'>
                    {showFilters && (
                        <div className='md:w-[28%]'>
                            <FilterCard />
                        </div>
                    )}
                    {
                        sortedFilterJobs.length <= 0 ? <span>Job not found</span> : (
                            <div className='flex-1 md:h-[88vh] md:overflow-y-auto pb-5'>
                                {sortByNearest && userLocation && (
                                    <div className='mb-2 text-sm text-gray-600'>
                                        Showing nearest jobs first based on your location.
                                    </div>
                                )}
                                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
                                    {displayedJobs.map((job) => (
                                        <motion.div
                                            initial={{ opacity: 0, x: 100 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            exit={{ opacity: 0, x: -100 }}
                                            transition={{ duration: 0.3 }}
                                            key={job?._id}>
                                            <Job job={job} />
                                        </motion.div>
                                    ))}
                                    {displayedTrustedJobs.map((job) => (
                                        <motion.div
                                            initial={{ opacity: 0, x: 100 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            exit={{ opacity: 0, x: -100 }}
                                            transition={{ duration: 0.3 }}
                                            key={job?._id}>
                                            <TrustedJobCard job={job} />
                                        </motion.div>
                                    ))}
                                </div>
                                {/* Toggle for regular jobs */}
                                {canToggleJobs && (
                                    <div className='flex justify-center mt-4'>
                                        <Button variant="outline" onClick={() => setShowAllJobs(!showAllJobs)}>
                                            {showAllJobs ? 'Show less' : 'Show more'}
                                        </Button>
                                    </div>
                                )}
                                {/* Toggle for trusted jobs */}
                                {canToggleTrusted && (
                                    <div className='flex justify-center mt-4'>
                                        <Button variant="outline" onClick={() => setShowAllTrusted(!showAllTrusted)}>
                                            {showAllTrusted ? 'Show less' : 'Show more'}
                                        </Button>
                                    </div>
                                )}
                            </div>
                        )
                    }
                </div>
            </div>


        </div>
    )
}

export default Jobs
