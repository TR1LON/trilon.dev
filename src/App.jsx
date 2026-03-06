import './App.css'

const GITHUB = 'https://github.com/TR1LON'
const AVATAR = 'https://avatars.githubusercontent.com/u/30213254?v=4'

const skills = [
  'Python', 'C', 'Java', 'JavaScript', 'React', 'Next.js',
  'Linux', 'Git', 'Docker', 'Binary Exploitation',
  'Memory Hacking', 'Web Security', 'Systems Programming',
  'Backend Infrastructure', 'Automation',
]

const projects = [
  {
    name: 'OmnIO',
    desc: 'A Java-based project built from scratch.',
    lang: 'Java',
    color: '#b07219',
    url: `${GITHUB}/OmnIO`,
  },
  {
    name: 'hw0-scout-hackintro',
    desc: 'Scout hacking introduction project.',
    lang: null,
    color: null,
    url: `${GITHUB}/hw0-scout-hackintro`,
  },
  {
    name: 'EnderIO',
    desc: 'Ender IO for Modern Minecraft — contributed deadlock fix.',
    lang: 'Java',
    color: '#b07219',
    url: `${GITHUB}/EnderIO`,
    fork: true,
  },
  {
    name: 'orjson',
    desc: 'Fast, correct Python JSON library supporting dataclasses & numpy.',
    lang: 'Python',
    color: '#3572A5',
    url: `${GITHUB}/orjson`,
    fork: true,
  },
]

function GithubIcon() {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor">
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z" />
    </svg>
  )
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="4" width="20" height="16" rx="2" />
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  )
}

function ExternalIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  )
}

function FolderIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h16z" />
    </svg>
  )
}

function App() {
  return (
    <>
      <main className="site">
        {/* Hero */}
        <section className="hero fade-in fade-in-1">
          <img src={AVATAR} alt="TRiLON" className="avatar" />
          <div className="hero-text">
            <h1>
              TRi<span className="accent">LON</span>
              <span className="cursor" />
            </h1>
            <p className="tagline">
              Software Engineer &amp; CS student @ University of Athens. 
              Python specialist with a focus on security, systems programming, 
              and full-stack tools.
            </p>
          </div>
          <div className="links">
            <a href={GITHUB} target="_blank" rel="noopener noreferrer" className="link-pill">
              <GithubIcon /> GitHub
            </a>
            <a href="mailto:contact@trilon.dev" className="link-pill">
              <MailIcon /> contact@trilon.dev
            </a>
          </div>
        </section>

        {/* About */}
        <section className="section fade-in fade-in-2">
          <h2 className="section-title">About</h2>
          <p className="about-text">
            3rd-year <strong>Computer Science</strong> student at the <strong>University of Athens</strong>. 
            I specialize in <strong>Python</strong>, systems programming, and application security. 
            My work revolves around automation, exploit development, and backend infrastructure. 
            I also have experience as a <strong>Business Analyst</strong>, bridging technical and strategic thinking.
          </p>
        </section>

        {/* Skills */}
        <section className="section fade-in fade-in-3">
          <h2 className="section-title">Stack</h2>
          <div className="skills-grid">
            {skills.map((s) => (
              <span key={s} className="skill-tag">{s}</span>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section className="section fade-in fade-in-4">
          <h2 className="section-title">Projects</h2>
          <div className="projects-grid">
            {projects.map((p) => (
              <a
                key={p.name}
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className="project-card"
              >
                <div className="project-name">
                  <FolderIcon />
                  {p.name}
                  {p.fork && <span style={{ fontSize: '0.65rem', color: 'var(--text-dim)' }}>(fork)</span>}
                </div>
                <p className="project-desc">{p.desc}</p>
                {p.lang && (
                  <div className="project-lang">
                    <span className="lang-dot" style={{ background: p.color }} />
                    {p.lang}
                  </div>
                )}
              </a>
            ))}
          </div>
        </section>
      </main>

      <footer className="footer fade-in fade-in-5">
        <p>
          &copy; {new Date().getFullYear()}{' '}
          <a href={GITHUB} target="_blank" rel="noopener noreferrer">TRiLON</a>{' '}
          &mdash; trilon.dev
        </p>
      </footer>
    </>
  )
}

export default App
