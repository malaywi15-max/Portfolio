const skills = [
  'HTML5',
  'CSS3',
  'JavaScript',
  'React',
  'Responsive Design',
  'UI Development',
  'GitHub',
  'Problem Solving',
  'Debugging',
  'Frontend UX',
]

const projects = [
  {
    title: 'Tire Finder',
    description:
      'A practical web app built to help users quickly search and compare tire options with a clean and simple experience.',
    tags: ['Web App', 'JavaScript', 'UX'],
    link: 'https://malaywi15-max.github.io/Tire-finder/',
  },
  {
    title: 'Portfolio Site',
    description:
      'A modern personal portfolio designed to present my work, skills, and contact details in a professional and polished way.',
    tags: ['Portfolio', 'React', 'Design'],
    link: '#contact',
  },
  {
    title: 'Future Projects',
    description:
      'I am continuing to build more web experiences focused on usability, clarity, and meaningful user value.',
    tags: ['Learning', 'Growth', 'Development'],
    link: '#contact',
  },
]

const experience = [
  {
    role: 'Frontend Developer',
    company: 'Independent Projects',
    period: '2024 — Present',
    summary: 'Building small web applications and learning to create clean, responsive interfaces with a user-first approach.',
  },
  {
    role: 'Self-taught Developer',
    company: 'Personal Learning',
    period: '2023 — 2024',
    summary: 'Focused on JavaScript, HTML, CSS, and modern frontend development through project-based practice.',
  },
  {
    role: 'Student / Hobbyist Builder',
    company: 'Growing Skills',
    period: '2022 — 2023',
    summary: 'Exploring web development, UI design fundamentals, and the process of turning ideas into working digital products.',
  },
]

const stats = [
  { value: '1', label: 'Live project' },
  { value: '3+', label: 'Learning goals' },
  { value: '100%', label: 'Motivated' },
]

function App() {
  return (
    <div className="portfolio-shell">
      <header className="topbar">
        <div className="brand">MA</div>
        <nav className="nav">
          <a href="#about">About</a>
          <a href="#work">Work</a>
          <a href="#experience">Experience</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main>
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow">Hi, I’m Mohammad Alaywi</p>
            <h1>Building simple, modern, and useful web experiences.</h1>
            <p className="lede">
              I’m a frontend developer focused on creating clean interfaces, solving real user problems, and turning ideas into practical projects that people can actually use.
            </p>
            <div className="hero-actions">
              <a className="button primary" href="#work">View project</a>
              <a className="button secondary" href="#contact">Let’s talk</a>
            </div>
            <ul className="socials" aria-label="Social links">
              <li><a href="https://github.com/malaywi15-max" target="_blank" rel="noreferrer">GitHub</a></li>
              <li><a href="https://malaywi15-max.github.io/Tire-finder/" target="_blank" rel="noreferrer">Live project</a></li>
              <li><a href="mailto:malaywi15@gmail.com">Email</a></li>
            </ul>
          </div>

          <div className="hero-card" aria-label="Profile summary card">
            <div className="avatar">MA</div>
            <div className="card-details">
              <span className="tag">Available for work</span>
              <h2>Frontend developer</h2>
              <p>Creating engaging user experiences and learning by building real projects.</p>
            </div>
          </div>
        </section>

        <section className="stats" aria-label="Highlights">
          {stats.map((stat) => (
            <div className="stat" key={stat.label}>
              <strong>{stat.value}</strong>
              <span>{stat.label}</span>
            </div>
          ))}
        </section>

        <section id="about" className="content-block">
          <div className="section-heading">
            <p className="eyebrow">About</p>
            <h2>I build web experiences that balance aesthetics and function.</h2>
          </div>
          <div className="about-grid">
            <p>
              I enjoy solving product problems with strong visual storytelling and clean, scalable code. My work sits at the
              intersection of design and engineering, helping brands create memorable digital experiences that are easy to use and enjoyable to explore.
            </p>
            <p>
              From strategy and wireframes to polished interfaces and front-end implementation, I focus on making every touchpoint feel intentional, responsive, and conversion-ready.
            </p>
          </div>
        </section>

        <section id="work" className="content-block">
          <div className="section-heading row">
            <div>
              <p className="eyebrow">Selected work</p>
              <h2>Projects that shaped my craft.</h2>
            </div>
            <a href="#contact" className="text-link">Work with me</a>
          </div>

          <div className="project-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.title}>
                <div className="project-visual" aria-hidden="true" />
                <div className="project-body">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="tag-list">
                    {project.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                  {project.link !== '#contact' && (
                    <a className="project-link" href={project.link} target="_blank" rel="noreferrer">
                      View project
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="experience" className="content-block">
          <div className="section-heading">
            <p className="eyebrow">Experience</p>
            <h2>Building products, teams, and trust.</h2>
          </div>

          <div className="timeline">
            {experience.map((item) => (
              <article className="timeline-item" key={`${item.company}-${item.role}`}>
                <div className="timeline-dot" aria-hidden="true" />
                <div className="timeline-content">
                  <div className="timeline-header">
                    <h3>{item.role}</h3>
                    <span>{item.period}</span>
                  </div>
                  <p className="company">{item.company}</p>
                  <p>{item.summary}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="content-block skill-block">
          <div className="section-heading">
            <p className="eyebrow">Tools & strengths</p>
            <h2>Focused on the skills that help products succeed.</h2>
          </div>

          <div className="skill-list">
            {skills.map((skill) => (
              <span key={skill} className="skill-pill">{skill}</span>
            ))}
          </div>
        </section>
      </main>

      <footer id="contact" className="footer">
        <div>
          <p className="eyebrow">Let’s build something great</p>
          <h2>Need a website or front-end project?</h2>
        </div>
        <div className="contact-actions">
          <a className="button primary" href="mailto:malaywi15@gmail.com">malaywi15@gmail.com</a>
          <a className="button secondary" href="tel:+96176745048">+961 76 745 048</a>
        </div>
      </footer>
    </div>
  )
}

export default App
/ /   t r i g g e r   r e d e p l o y  
 