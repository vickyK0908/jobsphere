import React, { useState } from "react";
import { motion } from "framer-motion";
import { jobs } from "../data";
import JobCard from "../components/JobCard";

function Home() {
  const [search, setSearch] = useState("");

  const filteredJobs = jobs.filter((job) =>
    job.title.toLowerCase().includes(search.toLowerCase()) ||
    job.company.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="home-premium">

      {/* ANIMATED BACKGROUND BLOBS */}
      <div className="blob blob1"></div>
      <div className="blob blob2"></div>

      {/* HERO SECTION */}
      <motion.div
        className="hero-premium glass"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >

        {/* BADGE */}
        <div className="badge">🟢 8+ new jobs added today</div>

        {/* HEADING */}
        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          Find jobs that <span>fit your future</span>
        </motion.h1>

        {/* SUBTEXT */}
        <p>
          Explore opportunities across India. Discover top companies and
          build your career with JobSphere.
        </p>

        {/* SEARCH BOX */}
        <motion.div
          className="search-box"
          whileHover={{ scale: 1.02 }}
        >
          <input
            type="text"
            placeholder="Search jobs, companies..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button>Search</button>
        </motion.div>

        {/* STATS */}
        <div className="stats">
          <div>
            <h3>600+</h3>
            <p>Jobs Available</p>
          </div>
          <div>
            <h3>150+</h3>
            <p>Companies</p>
          </div>
          <div>
            <h3>₹18 LPA</h3>
            <p>Avg Salary</p>
          </div>
        </div>

      </motion.div>

      {/* SEARCH RESULTS SECTION */}
      {search && (
        <motion.div
          className="search-results-section"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="section-title">
            {filteredJobs.length > 0
              ? `Found ${filteredJobs.length} result${filteredJobs.length !== 1 ? 's' : ''} for "${search}"`
              : `No results found for "${search}"`}
          </h2>
          
          <div className="jobs-grid">
            {filteredJobs.length > 0 ? (
              filteredJobs.map((job) => (
                <JobCard key={job.id} job={job} />
              ))
            ) : (
              <div className="no-results">
                <p>Try searching with different keywords</p>
              </div>
            )}
          </div>
        </motion.div>
      )}

    </div>
  );
}

export default Home;