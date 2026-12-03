import {
  ArrowDown,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Code2,
  ContactRound,
  MoveUpRight,
  Sparkles,
} from "lucide-react";
import { portfolio, type PortfolioProject } from "@/data/portfolio";
import { ContactForm } from "@/components/contact-form";

function SocialLink({
  href,
  label,
  icon,
}: {
  href: string | null;
  label: string;
  icon: "github" | "linkedin";
}) {
  const Icon = icon === "github" ? Code2 : ContactRound;

  if (!href) {
    return (
      <span className="social-link social-link-placeholder" title="Add profile URL in src/data/portfolio.ts">
        <Icon aria-hidden="true" size={16} />
        {label} <span className="placeholder-note">profile URL needed</span>
      </span>
    );
  }

  return (
    <a
      className="social-link"
      href={href}
      rel="noreferrer"
      target="_blank"
    >
      <Icon aria-hidden="true" size={16} />
      {label}
      <MoveUpRight aria-hidden="true" className="social-arrow" size={13} />
    </a>
  );
}

function ProjectCard({ project, index }: { project: PortfolioProject; index: number }) {
  return (
    <article className="project-card">
      <div
        aria-label={`${project.name} preview placeholder`}
        className={`project-preview preview-${project.theme}`}
        role="img"
      >
        <span className="preview-index">{String(index + 1).padStart(2, "0")}</span>
        <span aria-hidden="true" className="preview-orbit orbit-one" />
        <span aria-hidden="true" className="preview-orbit orbit-two" />
        <span aria-hidden="true" className="preview-core">
          {project.name === "AI Chatbot" ? (
            <Sparkles size={25} strokeWidth={1.4} />
          ) : (
            <Code2 size={26} strokeWidth={1.4} />
          )}
        </span>
        <span className="preview-caption">PROJECT PREVIEW · PLACEHOLDER</span>
      </div>
      <div className="project-body">
        <div className="project-heading">
          <div>
            <span className="eyebrow project-category">{project.category}</span>
            <h3>{project.name}</h3>
          </div>
          <span className="project-number">{String(index + 1).padStart(2, "0")}</span>
        </div>
        <p className="project-description">{project.description}</p>
        <div aria-label={`${project.name} technology stack`} className="project-stack">
          {project.stack.map((technology) => (
            <span className="stack-chip" key={technology}>
              {technology}
            </span>
          ))}
        </div>
        <div className="project-links">
          {project.repositoryUrl ? (
            <a href={project.repositoryUrl} rel="noreferrer" target="_blank">
              <Code2 aria-hidden="true" size={16} /> Repository
              <ArrowUpRight aria-hidden="true" size={14} />
            </a>
          ) : (
            <span className="project-link-placeholder">Repository link to be added</span>
          )}
          {project.demoUrl ? (
            <a href={project.demoUrl} rel="noreferrer" target="_blank">
              Live demo <ArrowUpRight aria-hidden="true" size={14} />
            </a>
          ) : (
            <span className="project-link-placeholder">Demo link to be added</span>
          )}
        </div>
      </div>
    </article>
  );
}

export function Portfolio() {
  const year = new Date().getFullYear();

  return (
    <>
      <header className="site-header">
        <div className="header-inner">
          <a aria-label="Asif Khan, back to top" className="brand" href="#top">
            <span aria-hidden="true" className="brand-mark">ak</span>
            <span className="brand-name">Asif Khan<span className="brand-dot">.</span></span>
          </a>
          <nav aria-label="Main navigation" className="desktop-nav">
            {portfolio.navigation.map((item) => (
              <a href={item.href} key={item.label}>{item.label}</a>
            ))}
          </nav>
          <a className="header-cta" href="#contact">
            Request CV <ArrowUpRight aria-hidden="true" size={14} />
          </a>
          <details className="mobile-nav">
            <summary aria-label="Toggle navigation menu">
              <span />
              <span />
            </summary>
            <nav aria-label="Mobile navigation">
              {portfolio.navigation.map((item) => (
                <a href={item.href} key={item.label}>{item.label}</a>
              ))}
              <a href="#contact">Request CV <ArrowUpRight aria-hidden="true" size={14} /></a>
            </nav>
          </details>
        </div>
      </header>

      <main id="top">
        <section aria-labelledby="hero-title" className="hero-section section-shell">
          <div className="hero-copy">
            <p className="availability">
              <span aria-hidden="true" className="availability-dot" />
              SOFTWARE ENGINEERING · {portfolio.location.toUpperCase()}
            </p>
            <p className="hero-greeting">Hi, I’m {portfolio.name}</p>
            <h1 id="hero-title">
              Building Digital
              <br />
              Experiences <span className="ampersand">&</span>
              <br />
              <span className="hero-title-accent">Intelligent Solutions</span>
            </h1>
            <p className="hero-description">{portfolio.introduction}</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">
                View projects <ArrowDownRight aria-hidden="true" size={17} />
              </a>
              <a className="button button-outline" href="#contact">
                Contact me <ArrowRight aria-hidden="true" size={16} />
              </a>
            </div>
            <div className="hero-socials">
              <SocialLink href={portfolio.githubUrl} icon="github" label="GitHub" />
              <SocialLink href={portfolio.linkedinUrl} icon="linkedin" label="LinkedIn" />
            </div>
          </div>
          <div className="hero-visual">
            <div aria-label="Profile photo placeholder for Asif Khan" className="profile-art" role="img">
              <div aria-hidden="true" className="profile-grid" />
              <span aria-hidden="true" className="profile-ring profile-ring-one" />
              <span aria-hidden="true" className="profile-ring profile-ring-two" />
              <span className="profile-initials">AK</span>
              <span className="profile-label">PROFILE PHOTO<br />PLACEHOLDER</span>
              <span className="profile-spark spark-one">✳</span>
              <span className="profile-spark spark-two">✳</span>
            </div>
            <div className="visual-caption">
              <span>01 — A little about my work</span>
              <a aria-label="Scroll to about section" href="#about">
                <ArrowDown aria-hidden="true" size={16} />
              </a>
            </div>
            <span aria-hidden="true" className="visual-coordinate">31° 32&apos; N&nbsp; / &nbsp;74° 21&apos; E</span>
          </div>
          <div className="hero-bottomline">
            <span>Curious by nature. Thoughtful by design.</span>
            <span>SCROLL TO EXPLORE <ArrowDown aria-hidden="true" size={13} /></span>
          </div>
        </section>

        <section aria-labelledby="about-title" className="section-shell content-section about-section" id="about">
          <div className="section-kicker"><span>01</span> THE PERSON BEHIND THE CODE</div>
          <div className="about-grid">
            <h2 className="section-title" id="about-title">
              Good work starts
              <br />
              with <span className="serif-accent">curiosity.</span>
            </h2>
            <div className="about-copy">
              <p>
                I’m a Software Engineering student from {portfolio.location} with a
                growing focus on full-stack development and AI automation. I enjoy
                turning ideas into useful, carefully made digital products.
              </p>
              <p>
                I keep learning by building, exploring how SaaS products work, and
                approaching each problem as a chance to make something clearer,
                more useful, and more human.
              </p>
              <a className="text-link" href="#experience">
                A little more about my journey <ArrowRight aria-hidden="true" size={15} />
              </a>
            </div>
          </div>
          <div className="about-principles">
            <div><span>01</span><strong>Stay curious</strong><p>Keep learning, one idea at a time.</p></div>
            <div><span>02</span><strong>Build with purpose</strong><p>Make things that solve real problems.</p></div>
            <div><span>03</span><strong>Think in systems</strong><p>Connect thoughtful software and automation.</p></div>
          </div>
        </section>

        <section aria-labelledby="skills-title" className="section-shell content-section skills-section" id="skills">
          <div className="section-heading">
            <div>
              <div className="section-kicker"><span>02</span> THE TOOLS I REACH FOR</div>
              <h2 className="section-title" id="skills-title">A growing <span className="serif-accent">toolkit.</span></h2>
            </div>
            <p className="section-intro">
              Technologies I’m learning and working with across modern web
              development and intelligent automation.
            </p>
          </div>
          <div className="skill-grid">
            {portfolio.skillGroups.map((group, index) => (
              <article className="skill-card" key={group.name}>
                <div className="skill-card-top"><span>0{index + 1}</span><Code2 aria-hidden="true" size={17} /></div>
                <h3>{group.name}</h3>
                <ul>
                  {group.skills.map((skill) => <li key={skill}>{skill}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="projects-title" className="section-shell content-section projects-section" id="projects">
          <div className="section-heading">
            <div>
              <div className="section-kicker"><span>03</span> SELECTED WORK</div>
              <h2 className="section-title" id="projects-title">Ideas into <span className="serif-accent">practice.</span></h2>
            </div>
            <p className="section-intro">
              A few projects in my orbit. Repository links, live demos, and
              project-specific technologies can be added as they’re confirmed.
            </p>
          </div>
          <div className="project-grid">
            {portfolio.projects.map((project, index) => (
              <ProjectCard index={index} key={project.name} project={project} />
            ))}
          </div>
        </section>

        <section aria-labelledby="experience-title" className="section-shell content-section experience-section" id="experience">
          <div className="section-heading">
            <div>
              <div className="section-kicker"><span>04</span> EXPERIENCE & LEARNING</div>
              <h2 className="section-title" id="experience-title">Always in <span className="serif-accent">progress.</span></h2>
            </div>
            <p className="section-intro">
              A learning journey, not a list of claims. I’m focused on building
              strong foundations through study and practical projects.
            </p>
          </div>
          <div className="timeline">
            {portfolio.experience.map((item, index) => (
              <article className="timeline-item" key={item.title}>
                <span className="timeline-marker" aria-hidden="true" />
                <span className="timeline-index">0{index + 1}</span>
                <div className="timeline-content">
                  <span className="eyebrow">{item.type}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
                <span className="timeline-date">ONGOING</span>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="contact-title" className="section-shell content-section contact-section" id="contact">
          <div className="contact-intro">
            <div className="section-kicker"><span>05</span> LET&apos;S MAKE SOMETHING MATTER</div>
            <h2 className="section-title" id="contact-title">
              Have a good
              <br />
              idea? <span className="serif-accent">Let’s talk.</span>
            </h2>
            <p>
              Interested in an internship, a project, or a thoughtful collaboration?
              I’d be glad to hear what you have in mind.
            </p>
            <div className="contact-details">
              <a className="contact-email" href={`mailto:${portfolio.email}`}>
                {portfolio.email} <ArrowUpRight aria-hidden="true" size={15} />
              </a>
              <span className="placeholder-note">Replace with your preferred contact email.</span>
              <div className="contact-socials">
                <SocialLink href={portfolio.githubUrl} icon="github" label="GitHub" />
                <SocialLink href={portfolio.linkedinUrl} icon="linkedin" label="LinkedIn" />
              </div>
            </div>
          </div>
          <div className="contact-form-wrap">
            <div className="form-intro"><span>01 / SAY HELLO</span><span>✳</span></div>
            <ContactForm />
            <p className="form-disclaimer">
              This form currently validates your message locally; connect an email
              service before using it to receive messages.
            </p>
          </div>
        </section>
      </main>

      <footer className="site-footer section-shell">
        <a aria-label="Asif Khan, back to top" className="brand footer-brand" href="#top">
          <span aria-hidden="true" className="brand-mark">ak</span>
          <span className="brand-name">Asif Khan<span className="brand-dot">.</span></span>
        </a>
        <span className="footer-note">Made with intention, in {portfolio.location}.</span>
        <div className="footer-links">
          <a href={portfolio.githubUrl} rel="noreferrer" target="_blank">GitHub <ArrowUpRight aria-hidden="true" size={13} /></a>
          {portfolio.linkedinUrl ? (
            <a href={portfolio.linkedinUrl} rel="noreferrer" target="_blank">LinkedIn <ArrowUpRight aria-hidden="true" size={13} /></a>
          ) : (
            <span title="Add profile URL in src/data/portfolio.ts">LinkedIn <span className="placeholder-note">URL needed</span></span>
          )}
          <a aria-label="Back to top" href="#top">Back to top <ArrowUpRight aria-hidden="true" size={13} /></a>
        </div>
        <span className="copyright">© {year} Asif Khan</span>
      </footer>
    </>
  );
}
