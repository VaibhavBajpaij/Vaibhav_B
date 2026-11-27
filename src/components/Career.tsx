import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My journey <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Open Source Contributor</h4>
                <h5>Astro, PostHog, Grafana, Mongoose, OWASP</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              8+ merged upstream pull requests across major production
              ecosystems—resolving state-isolation bugs in PostHog, React 18
              StrictMode crashes in Grafana, HTTP 429 rate-limiting in OWASP,
              Cloudflare dev prerendering in Astro, and active PRs in Google
              Flutter &amp; Meta Jest.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Founder & Software Developer</h4>
                <h5>CB Dev Studio</h5>
              </div>
              <h3>2025–26</h3>
            </div>
            <p>
              Founded CB Dev Studio, architecting flagship Android app Alarm
              Breaker (Google ML Kit posture & rep-counting, MVVM, Room SQLite)
              for Google Play Store alongside Food Intelligence OCR, AI Action
              Engine, and AI ATS Resume Screener.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Post-Training LLM / AI Intern</h4>
                <h5>Ethara AI</h5>
              </div>
              <h3>2026</h3>
            </div>
            <p>
              Engineered LLM evaluation harnesses, structured JSON prompt
              rubrics, and asynchronous FastAPI verification workflows across
              100+ production queries; built offline Food Intelligence OCR and
              Enterprise RAG pipelines.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>B.Tech — Information Technology</h4>
                <h5>NIET, Greater Noida (7.97 CGPA)</h5>
              </div>
              <h3>2022–26</h3>
            </div>
            <p>
              Graduating Class of 2026. Solved 357+ LeetCode problems, earned
              Oracle Cloud (OCI) Foundations & AI Foundations certifications,
              secured 2 top-10 hackathon finishes, and shipped AgriShield &
              CodeCure.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
