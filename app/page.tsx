const skills = [
  "HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js",
  "Node.js", "Prisma", "PostgreSQL", "Git & GitHub"
];

const projects = [
  {
    number: "01",
    name: "TravelBD",
    type: "Travel Booking Platform",
    description:
      "A travel platform concept for exploring destinations and managing tours, hotels, and bookings. Built with a modern Next.js workflow and database-backed features.",
    stack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL"],
    link: "https://github.com/cse-02-042-code",
    status: "Add your live demo link"
  },
  {
    number: "02",
    name: "AI Chat Doctor / MindCare AI",
    type: "AI-powered Chat Application",
    description:
      "An AI companion interface designed to provide supportive conversations through a clean, accessible chat experience.",
    stack: ["Next.js", "React", "Prisma", "AI Integration"],
    link: "https://github.com/cse-02-042-code",
    status: "Add your live demo link"
  }
];

export default function Home() {
  return (
    <main>
      <nav className="nav container">
        <a className="brand" href="#home">SB<span>.</span></a>
        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
        <a className="nav-cta" href="#contact">Let&apos;s talk <span>↗</span></a>
      </nav>

      <section className="hero container" id="home">
        <div className="hero-copy">



          <div className="profile-header-row">
            {/* বাম পাশে গোল ছবি */}
            <div className="profile-circle">
              <img src="/job.png" alt="Sudipto Biswas" />
            </div>

            {/* ছবির ডান পাশের অংশ (উপরে নাম, মাঝে দাগ, নিচে স্ট্যাটাস) */}
            <div className="profile-info-side">
              <div className="profile-name">
                <span>✦</span> SUDIPTO BISWAS
              </div>

              <div className="profile-divider"></div>

              <div className="availability">
                <i /> OPEN TO OPPORTUNITIES
              </div>
            </div>
          </div>

          <p className="eyebrow">HELLO, I&apos;M</p>
          <h1>Sudipto<br /><span>Biswas.</span></h1>
          <h2>Software Developer <b>·</b> CSE Graduate</h2>
          <p className="hero-text">
            I build clean, responsive web experiences and enjoy turning ideas
            into useful digital products. I&apos;m currently growing my skills
            and looking for opportunities to learn, contribute, and create.
          </p>
          <div className="hero-actions">
            <a className="button primary" href="#projects">Explore my work <span>↗</span></a>
            <a className="button secondary" href="#contact">Contact me</a>
          </div>
          <div className="socials">
            <a href="https://github.com/cse-02-042-code" target="_blank" rel="noreferrer">GitHub ↗</a>
            <a href="https://www.linkedin.com/in/sudipto-biswas-2843893ab/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
            <a href="mailto:e4psud@gmail.com">Email ↗</a>
          </div>
        </div>
        <div className="hero-art" aria-label="Decorative developer illustration">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="code-card">
            <div className="code-top"><span /><span /><span /><small>developer.ts</small></div>
            <div className="code-lines">
              <p><em>const</em> developer = {"{"}</p>
              <p className="indent">name: <strong>&quot;Sudipto&quot;</strong>,</p>
              <p className="indent">role: <strong>&quot;Software Developer&quot;</strong>,</p>
              <p className="indent">focus: [</p>
              <p className="indent2"><strong>&quot;Web Development&quot;</strong>,</p>
              <p className="indent2"><strong>&quot;Problem Solving&quot;</strong></p>
              <p className="indent">]</p>
              <p>{"};"}</p>
              <p className="cursor-line"><em>build</em> ( ) <span>▌</span></p>
            </div>
          </div>
          <div className="float-tag tag-top">{"<"} code with purpose {"/>"}</div>
          <div className="float-tag tag-bottom">Always learning ✳</div>
          <div className="hero-glow" />
        </div>
        <a className="scroll" href="#about">SCROLL TO EXPLORE ↓</a>
      </section>

      <section className="section container" id="about">
        <div className="section-label">01 / ABOUT ME</div>
        <div className="about-grid">
          <h2>Curious mind.<br /><span>Builder&apos;s mindset.</span></h2>
          <div>
            <p className="large-copy">
              I&apos;m a Computer Science and Engineering graduate from
              <strong> National University, Bangladesh</strong>, interested in
              building practical software and modern web applications.
            </p>
            <p className="muted">
              I enjoy learning new technologies, solving problems, and improving
              through hands-on projects. My goal is to grow as a software
              engineer and contribute to products that make a difference.
            </p>
            <div className="facts">
              <div><strong>3.30</strong><span>Final CGPA</span></div>
              <div><strong>Web</strong><span>Development focus</span></div>
              <div><strong>∞</strong><span>Curiosity to learn</span></div>
            </div>
          </div>
        </div>
      </section>

      <section className="section skills-section" id="skills">
        <div className="container">
          <div className="section-label">02 / TOOLKIT</div>
          <div className="section-heading">
            <h2>Skills & technologies</h2>
            <p>Tools I use and technologies I&apos;m actively improving.</p>
          </div>
          <div className="skills-grid">
            {skills.map((skill, index) => (
              <div className="skill" key={skill}><span>0{index + 1}</span>{skill}<b>↗</b></div>
            ))}
          </div>
        </div>
      </section>

      <section className="section container" id="projects">
        <div className="section-label">03 / SELECTED WORK</div>
        <div className="section-heading">
          <h2>Things I&apos;ve built<span>.</span></h2>
          <p>A selection of projects that reflect my learning and interests.</p>
        </div>
        <div className="projects">
          {projects.map((project) => (
            <article className="project" key={project.number}>
              <div className="project-top"><span>{project.number} / PROJECT</span><span className="project-arrow">↗</span></div>
              <p className="project-type">{project.type}</p>
              <h3>{project.name}</h3>
              <p className="project-description">{project.description}</p>
              <div className="tags">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
              <a className="project-link" href={project.link} target="_blank" rel="noreferrer">View source code ↗</a>
              <small className="placeholder-note">{project.status}</small>
            </article>
          ))}
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="container contact-inner">
          <div className="section-label">04 / GET IN TOUCH</div>
          <p className="eyebrow">HAVE A PROJECT OR OPPORTUNITY?</p>
          <h2>Let&apos;s create<br /><span>something great.</span></h2>
          <p className="contact-copy">I&apos;m open to entry-level software development roles, internships, and meaningful collaborations.</p>
          <a className="button primary" href="mailto:e4psud@gmail.com">Say hello <span>↗</span></a>
          <div className="contact-links">
            <a href="mailto:e4psud@gmail.com">e4psud@gmail.com</a>
            <a href="mailto:Sb5062433@gmail.com">Sb5062433@gmail.com</a>
            <a href="https://www.linkedin.com/in/sudipto-biswas-2843893ab/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
            <a href="https://github.com/cse-02-042-code" target="_blank" rel="noreferrer">GitHub ↗</a>
          </div>
        </div>
      </section>

      <footer className="footer container">
        <a className="brand" href="#home">SB<span>.</span></a>
        <p>Designed & built by Sudipto Biswas · © {new Date().getFullYear()}</p>
        <a href="#home">Back to top ↑</a>
      </footer>
    </main>
  );
}