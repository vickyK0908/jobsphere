import React, { Component } from "react";
import PropTypes from "prop-types";

class Footer extends Component {
  constructor(props) {
    super(props);
    this.state = {
      year: new Date().getFullYear(),
    };
  }

  render() {
    const { email, website, companyName } = this.props;
    
    return (
      <footer className="footer">

        {/* TOP */}
        <div className="footer-top">

          {/* BRAND */}
          <div className="footer-brand">
            <div className="logo-box">JS</div>
            <h2>JobSphere</h2>
            <p>Find your dream job easily 🚀</p>
          </div>

          {/* CONNECT */}
          <div className="footer-social">
            <h4>Connect</h4>
            <p>📧 {email}</p>
            <p>🌐 {website}</p>
          </div>

        </div>

        {/* BOTTOM */}
        <div className="footer-bottom">
          <p>© {this.state.year} {companyName}. All rights reserved.</p>
        </div>

      </footer>
    );
  }
}

// Props Validation using PropTypes
Footer.propTypes = {
  email: PropTypes.string,
  website: PropTypes.string,
  companyName: PropTypes.string
};

// Default Props
Footer.defaultProps = {
  email: "support@jobsphere.com",
  website: "www.jobsphere.com",
  companyName: "JobSphere"
};

export default Footer;