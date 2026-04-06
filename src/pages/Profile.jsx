import React from "react";
import { motion } from "framer-motion";

function Profile() {
  return (
    <div className="profile-page">
      {/* ANIMATED BACKGROUND BLOBS */}
      <div className="blob blob1"></div>
      <div className="blob blob2"></div>

      <motion.div
        className="profile-container"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {/* MAIN PROFILE CARD */}
        <motion.div
          className="profile-card-enhanced"
          whileHover={{ y: -5 }}
          transition={{ duration: 0.3 }}
        >
          <div className="profile-header">
            <div className="profile-avatar-large">VK</div>
            <div className="profile-badge">✨ Active</div>
          </div>

          <h2 className="profile-name">Vicky Kumar</h2>
          <p className="profile-title">Frontend Developer</p>

          <div className="profile-stats">
            <div className="stat-item">
              <h3>12</h3>
              <p>Applications</p>
            </div>
            <div className="stat-item">
              <h3>5</h3>
              <p>Interviews</p>
            </div>
            <div className="stat-item">
              <h3>2</h3>
              <p>Offers</p>
            </div>
          </div>

          <div className="profile-info-enhanced">
            <div className="info-row">
              <span className="info-icon">📧</span>
              <div>
                <p className="info-label">Email</p>
                <p className="info-value">vicky0908@email.com</p>
              </div>
            </div>
            <div className="info-row">
              <span className="info-icon">📍</span>
              <div>
                <p className="info-label">Location</p>
                <p className="info-value">Chennai, India</p>
              </div>
            </div>
            <div className="info-row">
              <span className="info-icon">💼</span>
              <div>
                <p className="info-label">Experience</p>
                <p className="info-value">3 Years</p>
              </div>
            </div>
          </div>

          <div className="skills-section">
            <h3>Skills</h3>
            <div className="skills-tags">
              <span className="skill-tag">React</span>
              <span className="skill-tag">JavaScript</span>
              <span className="skill-tag">CSS</span>
              <span className="skill-tag">HTML</span>
              <span className="skill-tag">Node.js</span>
              <span className="skill-tag">Git</span>
            </div>
          </div>

          <motion.button
            className="edit-profile-btn"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Edit Profile
          </motion.button>
        </motion.div>

        {/* SIDE CARDS */}
        <div className="profile-side">
          <motion.div
            className="profile-quick-card"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h3>🎯 Profile Completion</h3>
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: '75%' }}></div>
            </div>
            <p className="progress-text">75% Complete</p>
            <p className="progress-hint">Add portfolio to reach 100%</p>
          </motion.div>

          <motion.div
            className="profile-quick-card"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            <h3>📊 Recent Activity</h3>
            <div className="activity-list">
              <div className="activity-item">
                <span>Applied to Google</span>
                <span className="activity-time">2h ago</span>
              </div>
              <div className="activity-item">
                <span>Profile viewed by Amazon</span>
                <span className="activity-time">1d ago</span>
              </div>
              <div className="activity-item">
                <span>Updated resume</span>
                <span className="activity-time">3d ago</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="profile-quick-card"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <h3>💡 Recommendations</h3>
            <p className="recommendation-text">Based on your profile, we found 8 new jobs that match your skills</p>
            <button className="view-jobs-btn">View Jobs</button>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}

export default Profile;