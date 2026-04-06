import React from "react";
import PropTypes from "prop-types";
import { Link } from "react-router-dom";

function JobCard({ job }) {
  return (
    <div className="job-card">
      <div className="card-top">
        <div className="company-logo">{job.company.charAt(0)}</div>
        <div>
          <h3>{job.title}</h3>
          <p className="company">{job.company}</p>
        </div>
      </div>

      <div className="card-middle">
        <p>📍 {job.location}</p>
        <p className="salary">{job.salary}</p>
      </div>

      <Link to={`/job/${job.id}`} className="details-btn">
        View Details →
      </Link>
    </div>
  );
}

// Props Validation using PropTypes
JobCard.propTypes = {
  job: PropTypes.shape({
    id: PropTypes.number.isRequired,
    title: PropTypes.string.isRequired,
    company: PropTypes.string.isRequired,
    location: PropTypes.string.isRequired,
    salary: PropTypes.string.isRequired,
    department: PropTypes.string,
    experience: PropTypes.string,
    type: PropTypes.string,
    applicants: PropTypes.number,
    posted: PropTypes.string
  }).isRequired
};

export default JobCard;