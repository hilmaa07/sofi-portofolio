import { useNavigate } from 'react-router-dom';
import '../styles/Home.css';

const Home = () => {
  const navigate = useNavigate();

  const skills = ['React.js', 'JavaScript', 'Node.js', 'Python', 'CSS/SCSS', 'Git'];

  return (
    <div className="home-page">
      <section className="hero-section">
        <div className="hero-container">
          <div className="hero-content">
            <div className="hero-tag fade-in-up">
              <span className="dot"></span>
              Available for work
            </div>
            <h1 className="hero-name fade-in-up">
              Hi, I'm
              <span className="name-highlight"> Hilma<br /> Sofia<br /> Isnaini</span>
            </h1>
            <p className="hero-role fade-in-up">
              <span className="role-text">Student Developer</span>
              <span className="role-divider"> & </span>
              <span className="role-text">UI Designer</span>
            </p>
            <p className="hero-desc fade-in-up">
              Passionate developer crafting beautiful, functional web experiences.
              I turn complex problems into elegant, user-friendly solutions.
            </p>
            <div className="hero-actions fade-in-up">
              <button className="btn-primary-custom" onClick={() => navigate('/project')}>
                View My Projects →
              </button>
              <button className="btn-outline-custom" onClick={() => navigate('/about')}>
                About Me
              </button>
            </div>
            <div className="hero-skills fade-in-up">
              {skills.map((skill, i) => (
                <span key={i} className="skill-tag">{skill}</span>
              ))}
            </div>
          </div>

          <div className="hero-visual">
            <div className="profile-wrapper">
              <div className="profile-ring ring-1"></div>
              <div className="profile-ring ring-2"></div>
              <div className="profile-ring ring-3"></div>
              <div className="profile-img-container">
                <img
                  src="sofi.jpg"
                  alt="Profile"
                  className="profile-img"
                />
              </div>
              <div className="floating-card card-1">
                <span className="fc-icon">⚡</span>
                <div>
                  <div className="fc-label">Projects</div>
                  <div className="fc-value">20+</div>
                </div>
              </div>
              <div className="floating-card card-2">
                <span className="fc-icon">🏆</span>
                <div>
                  <div className="fc-label">Awards</div>
                  <div className="fc-value">5</div>
                </div>
              </div>
              <div className="floating-card card-3">
                <span className="fc-icon">💼</span>
                <div>
                  <div className="fc-label">Experience</div>
                  <div className="fc-value">3 yrs</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats row */}
        <div className="stats-row">
          {[
            { num: '20+', label: 'Projects Completed' },
            { num: '15+', label: 'Happy Clients' },
            { num: '3+', label: 'Years Experience' },
            { num: '5', label: 'Awards Won' },
          ].map((stat, i) => (
            <div key={i} className="stat-item">
              <span className="stat-num">{stat.num}</span>
              <span className="stat-label">{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Services section */}
      <section className="services-section">
        <div className="services-container">
          <p className="section-subtitle">What I Do</p>
          <h2 className="section-title">My Expertise</h2>
          <div className="services-grid">
            {[
              {
                icon: '🌐',
                title: 'Web Development',
                desc: 'Building modern, fast, and responsive web applications using React, Vue, and Node.js.',
                color: 'blue',
              },
              {
                icon: '🎨',
                title: 'UI/UX Design',
                desc: 'Crafting beautiful user interfaces with great user experience and attention to detail.',
                color: 'purple',
              },
              {
                icon: '📱',
                title: 'Mobile Development',
                desc: 'Creating cross-platform mobile apps with React Native for iOS and Android.',
                color: 'cyan',
              },
              {
                icon: '⚙️',
                title: 'Backend API',
                desc: 'Designing RESTful APIs and backend systems with Node.js, Express, and databases.',
                color: 'green',
              },
            ].map((service, i) => (
              <div key={i} className={`service-card service-${service.color}`}>
                <div className="service-icon">{service.icon}</div>
                <h3 className="service-title">{service.title}</h3>
                <p className="service-desc">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
