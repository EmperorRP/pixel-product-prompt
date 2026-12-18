import Subscribe from "./Subscribe";
import { ArrowUpRight, BookOpen, Braces, ListChecks, Server, Activity } from "lucide-react";
import { studies } from "../caseStudies";
import { projects } from "../projectIndex";
import avatar from "../assets/rahul-pixel-avatar.webp";
import avatarSmall from "../assets/rahul-pixel-avatar-240.webp";
import { BuildRibbon, ReadingProgress } from "./ScrollEffects";
import ProjectChat from "./ProjectChat";

const experience = [
  { ...studies[0], location: "Providence, RI", dates: "Jun–Dec 2026", skills: ["Computer vision", "Stakeholder discovery"], href: "/projects/brightstar/" },
  { ...studies[1], location: "Boston, MA", dates: "Oct–Dec 2026", skills: ["Workflow design", "AI evaluation"] },
  { ...studies[2], location: "Remote, UK", dates: "Mar–Jul 2025", skills: ["System design", "Cost optimization"] },
  {
    id: "covaln", organization: "CovalN", role: "Software Engineer", location: "New Delhi, India", dates: "Jun 2024–Feb 2025",
    summary: "I built React and Node.js workflows for researchers exploring more than 2,000 ML prediction result sets. The changes reduced page-load times by 40%.",
    skills: ["Research workflows", "Web performance"], stack: ["React", "Node.js"],
  },
];

const marks = { "job-pipeline": ListChecks, stillnote: BookOpen, inference: Activity, nas: Server, "output-eval": Braces };

export function ProjectMark({ id }: { id: string }) {
  const Mark = marks[id as keyof typeof marks] ?? Braces;
  return <span className={`project-mark mark-${id}`} aria-hidden="true"><Mark size={23} strokeWidth={1.8} /></span>;
}

export function WorkRows({ compact = false }: { compact?: boolean }) {
  return <div className="experience-list">
    {experience.slice(0, compact ? 3 : experience.length).map((item) => (
      <article className="experience-row" key={item.id} data-reveal>
        <div>
          <h3>{item.organization}</h3><p className="work-location">{item.location}</p><p className="work-dates">{item.dates}</p>
        </div>
        <div>
          <p className="work-role">{item.role}</p><p className="work-summary">{item.summary}</p>
          <ul className="work-chips" aria-label="Skills and tools">{[...item.skills, ...item.stack].map((tag) => <li key={tag}>{tag}</li>)}</ul>
          {"href" in item && <a className="project-link" href={item.href}>View Brightstar project <ArrowUpRight size={14} aria-hidden="true" /></a>}
        </div>
      </article>
    ))}
  </div>;
}

export function Homepage({ toolsUrl }: { toolsUrl: string }) {
  const highlights = projects.filter((item) => ["job-pipeline", "stillnote", "inference"].includes(item.id));
  return <main id="main" className="shell">
    <section className="home-hero" aria-labelledby="home-title">
      <h1 id="home-title" aria-label="Rahul Pujari" data-reveal>{["Rahul", "Pujari"].map((word, index) => (
        <span key={word}>{index === 1 && " "}{[...word].map((letter, i) =>
          <i key={i} style={{ animationDelay: `${(index * 5 + i) * 36}ms` }}>{letter}</i>
        )}</span>
      ))}</h1>
      <p className="hero-subtitle" data-reveal>I build and deploy AI systems for fun.</p>
      <div className="hero-body" data-reveal>
        <div className="hero-profile">
          <div className="portrait-stage">
            <div className="pixel-orbit" aria-hidden="true"><i /><i /><i /></div>
            <div className="hero-portrait">
              <img src={avatarSmall} srcSet={`${avatarSmall} 240w, ${avatar} 480w`} sizes="(min-width: 1234px) 185px, (min-width: 800px) 15vw, 120px" width={240} height={240} alt="Pixel-art portrait of Rahul Pujari" fetchPriority="high" />
            </div>
          </div>
          <p className="hero-copy">I’ve worked with client teams on computer vision and enterprise AI. I also build tools for people who want to automate parts of their everyday work.</p>
          <div className="hero-actions">
            <a className="button" href="#work">See my work</a>
            <a className="button secondary-button" href={toolsUrl}>Use my tools <ArrowUpRight size={15} aria-hidden="true" /></a>
            <a className="hero-contact" href="mailto:rpujari1@bu.edu">Get in touch</a>
          </div>
        </div>
        <ProjectChat toolsUrl={toolsUrl} />
      </div>
    </section>
    <section className="home-section" id="work" aria-labelledby="client-work">
      <div className="section-heading" data-reveal><h2 id="client-work"><span>Client</span> <span>work</span></h2><a className="project-link" href="/work/">View all work <ArrowUpRight size={14} aria-hidden="true" /></a></div>
      <WorkRows compact />
    </section>
    <BuildRibbon />
    <section className="home-section" aria-labelledby="personal-builds">
      <div className="section-heading" data-reveal><h2 id="personal-builds"><span>Personal</span> <span>builds</span></h2><a className="project-link" href="/projects/">View all projects <ArrowUpRight size={14} aria-hidden="true" /></a></div>
      <div className="personal-cards">{highlights.map((project) =>
        <a key={project.id} className="personal-card" data-reveal href={`${toolsUrl}?project=${project.id}`}>
          <ProjectMark id={project.id} /><h3>{project.title}</h3><p>{project.description}</p><span>{project.status}</span>
        </a>
      )}</div>
    </section>
    <section className="home-section" aria-labelledby="blog-preview">
      <div className="section-heading" data-reveal><h2 id="blog-preview"><span>Blog</span></h2><a className="project-link" href="/blog/">View blog <ArrowUpRight size={14} aria-hidden="true" /></a></div>
      <BlogRow />
      <Subscribe />
    </section>
  </main>;
}

export function BlogRow() {
  return <a className="blog-row" data-reveal href="/blog/application-pipeline/"><strong>Building a job application pipeline around a review step</strong><time dateTime="2026-12-15">Dec 15, 2026</time><ArrowUpRight size={16} aria-hidden="true" /></a>;
}

export function Blog({ article = false }: { article?: boolean }) {
  return <main id="main" className="shell text-page">
    {article ? (
      <article className="post">
        <ReadingProgress />
        <a className="back-link" href="/blog/">← Blog</a>
        <time dateTime="2026-12-15">Dec 15, 2026</time>
        <h1 data-reveal>Building a job application pipeline around a review step</h1>
        <p>Preparing an application means repeatedly checking the posting, finding relevant evidence in a résumé, and keeping track of what has already been submitted. I put those steps into a repeatable workflow so each application has one packet I can review.</p>
        <h2 data-reveal>Start with a verified role</h2>
        <p>The pipeline records the employer’s posting and checks whether the requisition is already in the tracker. From there it prepares a tailored résumé and draft answers using evidence from the master résumé.</p>
        <h2 data-reveal>Make the review step explicit</h2>
        <p>The draft packet surfaces unanswered questions. I review the source evidence and decide what to keep before interacting with the employer’s form. The tracker records a submission after I’ve confirmed it.</p>
        <h2 data-reveal>What I want to evaluate</h2>
        <p>I want to test whether the pipeline catches duplicate roles, flags claims without résumé evidence, and consistently stops for my review. Those checks will tell me where more automation would actually help.</p>
      </article>
    ) : <><h1 data-reveal>Blog</h1><p className="intro-copy">Notes on building AI systems and automating everyday work.</p><BlogRow /></>}
    <Subscribe />
  </main>;
}
