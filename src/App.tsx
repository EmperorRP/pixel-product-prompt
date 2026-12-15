import { lazy, Suspense, useEffect, useState, type ReactNode } from "react";
import { ArrowLeft, ArrowUpRight, Grid2X2, List, Moon, Sun } from "lucide-react";
import { brightstar, categories, projects, type Category } from "./projectIndex";
import { Blog, Homepage, ProjectMark, WorkRows } from "./pages/PortfolioContent";

const Tools = lazy(() => import("./pages/Tools"));
const page = document.body.dataset.page;
const standaloneTools = page === "tools" && !window.location.pathname.startsWith("/tools");
const portfolioUrl = standaloneTools ? "https://rahulpujari.com/" : "/";
const toolsUrl = import.meta.env.VITE_TOOLS_URL || "/tools/";
const email = "mailto:rpujari1@bu.edu";

type Theme = "system" | "light" | "dark";
type Layout = "rows" | "grid";

function getStored(key: string) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function setStored(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Preferences still apply for the current page.
  }
}

function Header({ isTools }: { isTools: boolean }) {
  const [theme, setTheme] = useState<Theme>(() => {
    const saved = getStored("portfolio-theme");
    return saved === "light" || saved === "dark" ? saved : "system";
  });
  const [systemDark, setSystemDark] = useState(() => window.matchMedia("(prefers-color-scheme: dark)").matches);
  const isDark = theme === "dark" || (theme === "system" && systemDark);
  const nextTheme = isDark ? "light" : "dark";

  useEffect(() => {
    const preference = window.matchMedia("(prefers-color-scheme: dark)");
    const update = () => setSystemDark(preference.matches);
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);

  function changeTheme() {
    setTheme(nextTheme);
    setStored("portfolio-theme", nextTheme);
    document.documentElement.dataset.theme = nextTheme;
  }

  return (
    <header className="site-header shell">
      <a className="wordmark" href={portfolioUrl}><span className="monogram" aria-hidden="true">RP</span> Rahul Pujari</a>
      <nav aria-label="Main navigation">
        {isTools ? <a href={portfolioUrl}>Portfolio</a> : (
          <>
            <a href="/work/">Work</a>
            <a href="/projects/">Projects</a>
            <a href="/blog/">Blog</a>
            <a className="nav-tools" href={toolsUrl} target="_blank" rel="noopener" aria-label="Tools (opens in a new tab)">Tools <ArrowUpRight size={13} aria-hidden="true" /></a>
            <a className="resume-nav" href="/rahul-pujari-resume.pdf">Résumé</a>
          </>
        )}
        <button className="theme-toggle" type="button" onClick={changeTheme} aria-label={`Switch to ${nextTheme} mode`} title={`Switch to ${nextTheme} mode`}>
          {isDark ? <Sun size={17} aria-hidden="true" /> : <Moon size={17} aria-hidden="true" />}
        </button>
      </nav>
    </header>
  );
}

function Footer() {
  return (
    <footer className="site-footer shell">
      <a href={email}>rpujari1@bu.edu</a>
      <div><a href="/rahul-pujari-resume.pdf">Résumé</a><a href="https://github.com/EmperorRP">GitHub</a><a href="https://www.linkedin.com/in/saileelarahulpujari/">LinkedIn</a></div>
    </footer>
  );
}

function ProjectIndex() {
  const [category, setCategory] = useState<Category>("All");
  const [layout, setLayout] = useState<Layout>(() => getStored("portfolio-layout") === "grid" ? "grid" : "rows");
  const visibleProjects = projects.filter((project) => category === "All" || category === project.category);

  function changeLayout(next: Layout) {
    setLayout(next);
    setStored("portfolio-layout", next);
  }

  return (
    <main className="shell" id="main">
      <section className="text-page" aria-labelledby="project-index-title" data-reveal><h1 id="project-index-title">Projects</h1><p className="intro-copy">Tools, research, and hardware I’m building on my own.</p></section>
      <section id="projects" className="projects" aria-labelledby="project-index-title">
        <div className="index-heading">
          <div className="index-controls">
            <div role="group" aria-label="Filter projects" className="filters">
              {categories.map((item) => <button type="button" key={item} aria-pressed={item === category} onClick={() => setCategory(item)}>{item}</button>)}
            </div>
            <div role="group" aria-label="Project layout" className="layout-picker">
              <button type="button" aria-label="Row view" title="Row view" aria-pressed={layout === "rows"} onClick={() => changeLayout("rows")}><List size={17} aria-hidden="true" /></button>
              <button type="button" aria-label="Grid view" title="Grid view" aria-pressed={layout === "grid"} onClick={() => changeLayout("grid")}><Grid2X2 size={16} aria-hidden="true" /></button>
            </div>
          </div>
        </div>
        <p className="sr-only" role="status">{visibleProjects.length} projects shown</p>
        <ul className={`project-list ${layout}`}>
          {visibleProjects.map((project) => {
            const url = `${toolsUrl}?project=${project.id}`;
            const contents = (
              <>
                <ProjectMark id={project.id} />
                <div className="project-title"><h3>{project.title}</h3><p>{project.category} / {project.discipline}</p></div>
                <p className="project-description">{project.description}</p>
                <span className="project-status">{project.status}</span>
                <ArrowUpRight className="project-arrow" size={17} aria-hidden="true" />
              </>
            );

            return (
              <li key={project.id} data-reveal>
                <a className="project-entry" href={url}>{contents}</a>
              </li>
            );
          })}
        </ul>
      </section>
    </main>
  );
}

function LatencyChart() {
  return (
    <figure className="project-panel benchmark">
      <figcaption>Median server latency</figcaption>
      <p className="benchmark-value">2.41 s <span aria-label="to">→</span> 0.84 s</p>
      <div className="bar-chart" aria-hidden="true">
        <div><span>Before</span><span className="bar-track"><span className="bar before" /></span><strong>2.41 s</strong></div>
        <div><span>After</span><span className="bar-track"><span className="bar after" /></span><strong>0.84 s</strong></div>
      </div>
      <p className="project-note">65% lower after batched inference and infrastructure changes.</p>
    </figure>
  );
}

function Brightstar() {
  return (
    <main className="shell brightstar-page" id="main">
      <a className="back-link" href="/work/"><ArrowLeft size={15} aria-hidden="true" /> Client work</a>
      <article aria-labelledby="brightstar-title">
        <div className="project-intro" data-reveal>
          <p className="eyebrow">{brightstar.organization} / {brightstar.role}</p>
          <h1 id="brightstar-title">Tablet-to-cloud<br />lottery slip scanning</h1>
          <p className="intro-copy">I helped shape the scanner requirements with senior stakeholders, built the vision pipeline, and deployed the API for a live tablet demo.</p>
        </div>
        <div className="project-details">
          <section aria-labelledby="ownership-title" data-reveal>
            <h2 id="ownership-title">The challenge and my role</h2>
            <p>{brightstar.sections[0][1]} I deployed the FastAPI service for the World Lottery Summit demo.</p>
          </section>
          <section aria-labelledby="pipeline-title" data-reveal>
            <h2 id="pipeline-title">How a scan moves through the system</h2>
            <ol className="scan-flow">
              <li><strong>Tablet capture</strong><span>Scan a lottery slip</span></li>
              <li><strong>FastAPI on Databricks</strong><span>Handle the cloud request</span></li>
              <li><strong>Vision pipeline</strong><span>Process and return results</span></li>
            </ol>
            <p>Seven stages built with Python, OpenCV, and ONNX Runtime. The team adopted the interfaces across Python, Kotlin, and Dart.</p>
          </section>
          <section aria-labelledby="testing-title" data-reveal>
            <h2 id="testing-title">How I measured it</h2>
            <p>I benchmarked 276 images and tracked the team’s F1 improvement from 0.87 to 0.97.</p>
            <LatencyChart />
          </section>
          <section aria-labelledby="terminology-title" data-reveal>
            <h2 id="terminology-title">Terminology</h2>
            <dl>
              <div><dt>Batched inference</dt><dd>Processing multiple inputs together in one model run.</dd></div>
              <div><dt>F1 score</dt><dd>A combined measure of precision and recall.</dd></div>
            </dl>
          </section>
          <section aria-labelledby="stack-title" data-reveal>
            <h2 id="stack-title">Stack</h2>
            <ul className="stack">{brightstar.stack.map((item) => <li key={item}>{item}</li>)}</ul>
            <a className="project-link" href="/rahul-pujari-resume.pdf">Résumé <ArrowUpRight size={14} aria-hidden="true" /></a>
          </section>
        </div>
      </article>
    </main>
  );
}

function Reveal({ children }: { children: ReactNode }) {
  useEffect(() => {
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          observer.unobserve(entry.target);
        }
      }
    }, { threshold: 0.14 });
    const main = document.getElementById("main");
    const observe = () => main?.querySelectorAll("[data-reveal]:not(.revealed)").forEach((item) => observer.observe(item));
    const mutations = new MutationObserver(observe);
    observe();
    if (main) mutations.observe(main, { childList: true, subtree: true });
    return () => {
      mutations.disconnect();
      observer.disconnect();
    };
  }, []);

  return children;
}

export default function App() {
  const isTools = page === "tools";
  const currentPage = {
    brightstar: <Brightstar />,
    work: <main id="main" className="shell text-page"><h1 data-reveal>Client work</h1><WorkRows /></main>,
    projects: <ProjectIndex />,
    blog: <Blog />,
    post: <Blog article />,
  }[page];
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header isTools={isTools} />
      {isTools ? <Suspense fallback={<main className="shell" id="main">Loading tools…</main>}><Reveal><Tools /></Reveal></Suspense> : (
        <Reveal>{currentPage ?? <Homepage toolsUrl={toolsUrl} />}</Reveal>
      )}
      {!isTools && <Footer />}
    </>
  );
}
