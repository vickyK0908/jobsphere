import React, { useState } from "react";
import { useParams } from "react-router-dom";
import { jobs } from "../data";

function JobDetails() {
  const { id } = useParams();
  const job = jobs.find((j) => j.id === parseInt(id));

  const [activeTab, setActiveTab] = useState("overview");
  const [saved, setSaved] = useState(false);
  const [applyOpen, setApplyOpen] = useState(false);

  if (!job) {
    return <h2 style={{ padding: "40px" }}>Job not found</h2>;
  }

  return (
    <div className="job-page">

      {/* HEADER */}
      <div className="job-header">

        {/* LEFT */}
        <div className="job-left">
          <div className="logo-box">
            {job.company.charAt(0)}
          </div>

          <div>
            <h2>{job.title}</h2>
            <p>{job.company} • {job.location}</p>

            {/* TAGS */}
            <div className="tags">
              <span>React</span>
              <span>JavaScript</span>
              <span>UI</span>
            </div>
          </div>
        </div>

        {/* RIGHT */}
        <div className="job-right">
          <h3 className="salary">{job.salary}</h3>

          <div className="actions">

            {/* SAVE BUTTON */}
            <button
              className="save-btn"
              onClick={() => setSaved(!saved)}
            >
              {saved ? "Saved ✅" : "Save"}
            </button>

            {/* APPLY BUTTON */}
            <button
              className="apply-btn"
              onClick={() => setApplyOpen(true)}
            >
              Apply Now
            </button>

          </div>
        </div>

      </div>

      {/* TABS */}
      <div className="tabs">
        <button
          onClick={() => setActiveTab("overview")}
          className={activeTab === "overview" ? "active" : ""}
        >
          Overview
        </button>

        <button
          onClick={() => setActiveTab("responsibilities")}
          className={activeTab === "responsibilities" ? "active" : ""}
        >
          Responsibilities
        </button>

        <button
          onClick={() => setActiveTab("requirements")}
          className={activeTab === "requirements" ? "active" : ""}
        >
          Requirements
        </button>
      </div>

      {/* CONTENT */}
      <div className="tab-content">

        {/* OVERVIEW */}
        {activeTab === "overview" && (
          <p>
            This role involves building scalable applications and working on
            modern UI systems. You will collaborate with cross-functional teams
            to deliver high-quality products.
          </p>
        )}

        {/* RESPONSIBILITIES */}
        {activeTab === "responsibilities" && (
          <ul>
            <li>Develop and maintain frontend systems</li>
            <li>Work closely with backend teams</li>
            <li>Improve performance and UI experience</li>
          </ul>
        )}

        {/* REQUIREMENTS */}
        {activeTab === "requirements" && (
          <ul>
            <li>Strong knowledge of React and JavaScript</li>
            <li>Problem-solving skills</li>
            <li>Understanding of modern UI/UX</li>
          </ul>
        )}

        {/* INFO GRID */}
        <div className="info-grid">
          <div><span>Department</span>{job.department}</div>
          <div><span>Experience</span>{job.experience}</div>
          <div><span>Work Style</span>{job.type}</div>
          <div><span>Employment</span>Full-time</div>
          <div><span>Applicants</span>{job.applicants} people</div>
          <div><span>Posted</span>{job.posted}</div>
        </div>

      </div>

      {/* APPLY MODAL */}
      {applyOpen && (
        <div className="modal">
          <div className="modal-box">
            <h3>Apply for {job.title}</h3>

            <input type="text" placeholder="Your Name" />
            <input type="email" placeholder="Email" />

            <button onClick={() => setApplyOpen(false)}>
              Submit
            </button>
          </div>
        </div>
      )}

    </div>
  );
}

export default JobDetails;