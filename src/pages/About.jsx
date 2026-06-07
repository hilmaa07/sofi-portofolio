import '../styles/About.css';

const skills = [
  { name: 'React.js', level: 80, color: '#61dafb' },
  { name: 'JavaScript', level: 85, color: '#f7df1e' },
  { name: 'Node.js', level: 70, color: '#68a063' },
  { name: 'HTML/CSS', level: 95, color: '#e34c26' },
  { name: 'Python', level: 70, color: '#3572A5' },
  { name: 'Git', level: 85, color: '#f05033' },
  { name: 'MySQL', level: 75, color: '#00758f' },
  { name: 'Figma', level: 95, color: '#a259ff' },
];

const education = [
  {
    school: 'SMKN 1 Purbalingga',
    major: 'Rekayasa Perangkat Lunak',
    year: '2024 – 2027',
    icon: '🏫',
  },
];

const contacts = [
  { icon: '📧', label: 'Email', value: 'mufflerhs@gmail.com', href: 'mailto:arya.pratama@email.com' },
  { icon: '📞', label: 'WhatsApp', value: '+62 856-0064-0035', href: 'https://wa.me/6281234567890' },
  { icon: '📍', label: 'Location', value: 'Jawa Tengah, Indonesia', href: null },
];

const socials = [
  { icon: '📦', label: 'GitHub', href: 'https://github.com/hilmaa07', color: '#fff' },
  { icon: '📷', label: 'Instagram', href: 'https://www.instagram.com/hlmaasn_/', color: '#e1306c' },
];

const About = () => {
  return (
    <div className="page-wrapper">
      <div className="about-page">
        {/* Hero about */}
        <section className="about-hero">
          <div className="about-intro">
            <div>
              <p className="section-subtitle">Get to Know Me</p>
              <h1 className="section-title">About Me</h1>
              <p className="about-text">
                Halo! Saya <strong style={{ color: 'var(--accent)' }}>Hilma Sofia Isnaini</strong>, Seorang Siswa Developer
                yang passionate dalam menciptakan pengalaman web yang indah dan fungsional.
              </p>
              <p className="about-text">
                Saya memulai perjalanan coding sejak kelas 10 SMK, dan sejak saat itu tidak bisa berhenti
                belajar dan bereksperimen dengan teknologi baru. Saya percaya bahwa kode yang baik bukan hanya
                yang berfungsi, tapi juga yang mudah dibaca dan dipelihara.
              </p>
              <p className="about-text">
                Ketika sedang tidak ngoding, saya kadang lebih ke mengeksplor hal hal baru ataupun codingan baru.
                ya walaupun sedikit-sedikit, tapi itu bisa jadi sebuah inspirasi baru.
              </p>
              <div className="about-badges">
                <span className="about-badge">🚀 Fast Learner</span>
                <span className="about-badge">🤝 Team Player</span>
                <span className="about-badge">💡 Creative Thinker</span>
                <span className="about-badge">🎯 Detail Oriented</span>
              </div>
            </div>
          </div>
          <div className="about-photo">
            <div className="about-photo-frame">
              <img
                src="sofi.jpg"
                alt="About"
              />
              <div className="about-photo-deco"></div>
            </div>
            <div className="about-stat-cards">
              <div className="astat">
                <span className="astat-num">3+</span>
                <span className="astat-label">Years Coding</span>
              </div>
              <div className="astat">
                <span className="astat-num">10+</span>
                <span className="astat-label">Projects Done</span>
              </div>
            </div>
          </div>
        </section>

        {/* Skills */}
        <section className="skills-section">
          <p className="section-subtitle">What I Know</p>
          <h2 className="section-title">My Skills</h2>
          <div className="skills-grid">
            {skills.map((skill, i) => (
              <div key={i} className="skill-item">
                <div className="skill-info">
                  <span className="skill-name">{skill.name}</span>
                  <span className="skill-pct">{skill.level}%</span>
                </div>
                <div className="skill-bar-bg">
                  <div
                    className="skill-bar-fill"
                    style={{
                      width: `${skill.level}%`,
                      background: `linear-gradient(90deg, var(--blue-mid), ${skill.color})`,
                      animationDelay: `${i * 0.1}s`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Education */}
        <section className="edu-section">
          <p className="section-subtitle">My Background</p>
          <h2 className="section-title">Education</h2>
          <div className="edu-timeline">
            {education.map((edu, i) => (
              <div key={i} className="edu-item">
                <div className="edu-icon">{edu.icon}</div>
                <div className="edu-content">
                  <h3 className="edu-school">{edu.school}</h3>
                  <p className="edu-major">{edu.major}</p>
                  <span className="edu-year">{edu.year}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Contact + Social */}
        <section className="contact-section">
          <div className="contact-grid">
            <div>
              <p className="section-subtitle">Get In Touch</p>
              <h2 className="section-title">Contact</h2>
              <div className="contact-list">
                {contacts.map((c, i) => (
                  <div key={i} className="contact-item">
                    <span className="contact-icon">{c.icon}</span>
                    <div>
                      <div className="contact-label">{c.label}</div>
                      {c.href ? (
                        <a href={c.href} className="contact-value link">{c.value}</a>
                      ) : (
                        <span className="contact-value">{c.value}</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <p className="section-subtitle">Follow Me</p>
              <h2 className="section-title">Social Media</h2>
              <div className="social-grid">
                {socials.map((s, i) => (
                  <a key={i} href={s.href} target="_blank" rel="noopener noreferrer" className="social-card">
                    <span className="social-icon">{s.icon}</span>
                    <span className="social-label">{s.label}</span>
                    <span className="social-arrow">→</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;
