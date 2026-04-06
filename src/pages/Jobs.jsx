import React, { useState } from "react";
import { jobs } from "../data";
import JobCard from "../components/JobCard";

function Jobs() {
  const [department, setDepartment] = useState("All");
  const [experience, setExperience] = useState("All");
  const [type, setType] = useState("All");

  const filteredJobs = jobs.filter((job) => {
    return (
      (department === "All" || job.department === department) &&
      (experience === "All" || job.experience === experience) &&
      (type === "All" || job.type === type)
    );
  });

  return (
    <div className="jobs-page">

      {/* SIDEBAR */}
      <div className="filters">
        <h3>Filters</h3>

        <label>Department</label>
        <select onChange={(e) => setDepartment(e.target.value)}>
          <option>All</option>
          <option>Engineering</option>
          <option>Design</option>
          <option>Marketing</option>
        </select>

        <label>Experience</label>
        <select onChange={(e) => setExperience(e.target.value)}>
          <option>All</option>
          <option>Junior</option>
          <option>Mid-Level</option>
          <option>Senior</option>
        </select>

        <label>Job Type</label>
        <select onChange={(e) => setType(e.target.value)}>
          <option>All</option>
          <option>Full-time</option>
          <option>Remote</option>
          <option>Hybrid</option>
        </select>
      </div>

      {/* JOB LIST */}
      <div className="jobs-list">
        {filteredJobs.map((job) => (
          <JobCard key={job.id} job={job} />
        ))}
      </div>

    </div>
  );
}

export default Jobs;