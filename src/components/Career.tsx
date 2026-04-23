import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>

        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>

          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Junior Backend Developer</h4>
                <h5>Career Beginning</h5>
              </div>
              <h3>2017 - 2019</h3>
            </div>
            <p>
              Started my professional journey working with Laravel and Lumen,
              focusing on building RESTful APIs and backend services. Gained
              strong experience in database design, API authentication, and
              integrating backend systems with frontend applications.
            </p>
          </div>

          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Laravel Backend Developer</h4>
                <h5>Application Development</h5>
              </div>
              <h3>2019 - 2022</h3>
            </div>
            <p>
              Developed scalable web applications using the Laravel framework.
              Worked on enterprise solutions including ERP modules, procurement
              workflows, and REST API integrations. Focused on clean
              architecture, performance optimization, and secure backend
              development.
            </p>
          </div>

          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Senior Laravel Developer</h4>
                <h5>Current Role</h5>
              </div>
              <h3>2022 - Present</h3>
            </div>
            <p>
              Currently leading backend development for complex systems such as
              ERP, E-Procurement, and Transport Management platforms. My
              responsibilities include designing system architecture, managing
              APIs, integrating payment gateways, optimizing databases, and
              mentoring development teams.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Career;