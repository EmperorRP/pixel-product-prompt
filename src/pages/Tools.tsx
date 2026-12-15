import { useEffect, useRef, useState, type FormEvent, type MouseEvent } from "react";
import { ArrowDown, ArrowRight, ArrowUpRight, CheckCircle2, ChevronRight, FlaskConical, LayoutGrid, Play, XCircle } from "lucide-react";
import { projects } from "../projectIndex";
import { ProjectMark } from "./PortfolioContent";

const expected = { invoice_id: "INV-1042", amount_due_cents: 12450, currency: "USD" };
const samples = {
  clean: JSON.stringify(expected, null, 2),
  mismatch: JSON.stringify({ ...expected, amount_due_cents: 1245 }, null, 2),
  invalid: 'The amount due is $124.50.',
};
type Sample = keyof typeof samples;

interface CheckResult {
  label: string;
  passed: boolean;
  description: string;
}

function evaluate(text: string): CheckResult[] {
  let parsed: unknown;
  try {
    parsed = JSON.parse(text);
  } catch {
    return [{ label: "Valid JSON object", passed: false, description: "The response could not be parsed. Enter a single JSON object." }];
  }

  if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
    return [{ label: "Valid JSON object", passed: false, description: "The response must be a JSON object." }];
  }

  const record = parsed as Record<string, unknown>;
  const schema = Object.entries(expected).every(([key, value]) =>
    Object.prototype.hasOwnProperty.call(record, key) &&
      (typeof value === "number" ? Number.isInteger(record[key]) : typeof record[key] === "string"),
  );
  const matches = Object.entries(expected).every(([key, value]) => record[key] === value);
  const mismatchedFields = Object.entries(expected)
    .filter(([key, value]) => record[key] !== value)
    .map(([key]) => key)
    .join(", ");

  return [
    { label: "Valid JSON object", passed: true, description: "The response parsed successfully." },
    { label: "Required fields and types", passed: schema, description: schema ? "The invoice ID, integer amount in cents and currency are present." : "Include invoice_id and currency as strings, and amount_due_cents as an integer." },
    { label: "Exact match", passed: matches, description: matches ? "All three extracted values match the reference." : `Check these fields against the reference: ${mismatchedFields}.` },
  ];
}

const pipeline = [
  { label: "Research", title: "Verify the role", description: "Capture the employer’s posting and check the requisition against the application tracker.", artifact: "Verified posting · Duplicate check complete" },
  { label: "Draft", title: "Prepare an application packet", description: "Match the posting’s requirements to examples from the master résumé. Assemble a tailored résumé, draft answers and optional outreach.", artifact: "Tailored résumé · Draft answers · Outreach draft" },
  { label: "Review", title: "Bring in the applicant", description: "Surface unanswered questions and let the applicant check the packet before any interaction with the employer’s form.", artifact: "Packet awaiting applicant review" },
  { label: "Track", title: "Record the outcome", description: "Once the applicant confirms submission, update the tracker and attach the confirmation to the packet.", artifact: "Submission confirmed · Tracker updated" },
];

function PipelineDemo() {
  const [step, setStep] = useState(0);
  const current = pipeline[step];

  return (
    <section id="job-pipeline" className="eval-panel pipeline-panel" aria-labelledby="pipeline-title" data-reveal>
      <div className="eval-heading">
        <h2 id="pipeline-title">Follow an application</h2>
        <p className="local-note">Walk through a fictional application. This demo uses sample data.</p>
      </div>
      <ol className="pipeline-steps" aria-label="Application stages">
        {pipeline.map(({ label }, index) => (
          <li key={label}><button type="button" aria-current={index === step ? "step" : undefined} onClick={() => setStep(index)}>{label}</button></li>
        ))}
      </ol>
      <div className="pipeline-result" key={step} aria-live="polite">
        <p className="case-org">Example role · Applied AI Engineer at Northstar Labs</p>
        <h3>{current.title}</h3>
        <p>{current.description}</p>
        <p className="pipeline-artifact"><CheckCircle2 size={16} aria-hidden="true" /> {current.artifact}</p>
      </div>
      <button className="button button-dark" type="button" onClick={() => setStep((step + 1) % pipeline.length)}>
        {step === pipeline.length - 1 ? "Restart walkthrough" : "Next step"} <ArrowRight size={16} />
      </button>
    </section>
  );
}

function OutputEval() {
  const [output, setOutput] = useState(samples.clean);
  const [sample, setSample] = useState<Sample | "custom">("clean");
  const [results, setResults] = useState<CheckResult[] | null>(null);

  function chooseSample(next: Sample) {
    setSample(next);
    setOutput(samples[next]);
    setResults(null);
  }

  function run(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setResults(evaluate(output));
  }

  const passed = results?.filter((result) => result.passed).length;
  const plannedChecks = 3;

  return (
        <section id="output-eval" className="eval-panel" aria-labelledby="eval-title" data-reveal>
          <div className="eval-heading">
            <h2 id="eval-title">Output Eval</h2>
            <p>Compare an invoice extraction with a known reference. Edit the sample response and run the checks to see exactly what passes.</p>
            <p className="local-note">Uses a fictional invoice. Checks run locally in your browser.</p>
          </div>
          <div className="reference">
            <h3>Source text</h3>
            <p>“Invoice INV-1042. Total due: $124.50 USD.”</p>
            <details><summary>View expected JSON</summary><pre>{samples.clean}</pre></details>
          </div>
          <form onSubmit={run}>
            <label htmlFor="sample">Sample response</label>
            <select id="sample" value={sample} onChange={(event) => chooseSample(event.target.value as Sample)}>
              <option value="clean">Correct extraction</option>
              <option value="mismatch">Incorrect amount</option>
              <option value="invalid">Plain text response</option>
              {sample === "custom" && <option value="custom">Edited response</option>}
            </select>
            <label htmlFor="model-output">Candidate response</label>
            <textarea id="model-output" spellCheck={false} value={output} onChange={(event) => {
              setOutput(event.target.value);
              setSample("custom");
              setResults(null);
            }} />
            <button className="button button-dark" type="submit"><Play size={16} /> Run checks</button>
          </form>
          <div className="results" aria-live="polite" aria-atomic="true">
            {results && (
              <>
                <h3>{passed} of {plannedChecks} checks passed</h3>
                <ul>{results.map((result) => (
                  <li key={result.label}>
                    {result.passed ? <CheckCircle2 className="pass" size={19} aria-hidden="true" /> : <XCircle className="fail" size={19} aria-hidden="true" />}
                    <div><strong>{result.label} <span className="sr-only">{result.passed ? "passed" : "failed"}</span></strong><p>{result.description}</p></div>
                  </li>
                ))}</ul>
                {results.length < plannedChecks && <p>The field and exact-match checks need a valid JSON object.</p>}
              </>
            )}
          </div>
        </section>
  );
}

const catalog = [
  { label: "Workflow", ids: ["job-pipeline"] },
  { label: "Writing and reflection", ids: ["stillnote"] },
  { label: "Evaluation", ids: ["output-eval"] },
  { label: "Research and hardware", ids: ["inference", "nas"] },
];

function JobResources() {
  return (
    <div className="tool-demos tool-resources">
      <section className="eval-panel" id="resources" data-reveal>
        <h2>Source and setup</h2>
        <p>The reusable worksheet walks through the same review steps as the on-site demo.</p>
        <a className="text-link" href="/job-application-template.md" download>Download the workflow template</a>
        <p>For a private automation setup, keep model-provider credentials on your own backend. Use fictional data to try the workflow here.</p>
        <details>
          <summary>Prompt to use in your own ChatGPT chat</summary>
          <p>Compare the job posting and résumé I provide. Map the requirements to evidence in the résumé. Flag requirements without evidence, then draft a reviewable application packet for me to check.</p>
        </details>
      </section>
      <section className="eval-panel" data-reveal>
        <h2>Evaluation plan</h2>
        <ul><li>Flag résumé claims without supporting evidence.</li><li>Detect an already-tracked requisition.</li><li>Pause for applicant review before submission.</li></ul>
      </section>
    </div>
  );
}

function readToolProject() {
  const id = new URLSearchParams(window.location.search).get("project") ?? window.location.hash.slice(1);
  return projects.some((project) => project.id === id) ? id : "";
}

export default function Tools() {
  const [filter, setFilter] = useState("");
  const [projectId, setProjectId] = useState(readToolProject);
  const current = projects.find((item) => item.id === projectId);
  const focusHeading = useRef(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const [sampleRun, setSampleRun] = useState(0);
  const filtered = projects.filter((item) =>
    (item.title + " " + item.description + " " + item.discipline).toLowerCase().includes(filter.trim().toLowerCase()),
  );

  useEffect(() => {
    const readHistory = () => setProjectId(readToolProject());
    window.addEventListener("popstate", readHistory);
    window.addEventListener("hashchange", readHistory);
    return () => {
      window.removeEventListener("popstate", readHistory);
      window.removeEventListener("hashchange", readHistory);
    };
  }, []);

  useEffect(() => {
    document.title = `${current?.title ?? "Toolboard"} | Rahul Pujari`;
    if (focusHeading.current) {
      focusHeading.current = false;
      heading.current?.focus({ preventScroll: true });
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [current]);

  function openProject(event: MouseEvent<HTMLAnchorElement>) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const url = new URL(event.currentTarget.href);
    const next = url.searchParams.get("project") ?? "";
    if (next === projectId && !window.location.hash) return;
    window.history.pushState(null, "", url.pathname + url.search);
    focusHeading.current = next !== projectId;
    setProjectId(next);
  }

  return (
    <main id="main" className="shell toolboard">
      <aside className="toolboard-nav">
        <a className="toolboard-name" href="?" onClick={openProject}>Toolboard</a>
        <nav aria-label="Toolboard categories">
          <a className="toolboard-index-link" href="?" onClick={openProject} aria-current={current ? undefined : "page"}>
            <LayoutGrid size={16} aria-hidden="true" /> All projects
          </a>
          {catalog.map(({ label, ids }, index) => (
            <details className="tool-category" key={label} open={current ? ids.includes(current.id) : index === 0}>
              <summary><span>{label}</span><ChevronRight size={16} aria-hidden="true" /></summary>
              <div className="tool-category-links">
              {projects.filter((item) => ids.includes(item.id)).map((item) => (
                <a key={item.id} href={`?project=${item.id}`} onClick={openProject} aria-current={item.id === projectId ? "page" : undefined}>
                  {item.title}
                </a>
              ))}
              </div>
            </details>
          ))}
        </nav>
      </aside>
      <div className="toolboard-content" key={current?.id ?? "catalog"}>
        {current ? (
          <>
            <a className="back-link" href="?" onClick={openProject}>← All projects</a>
            <section className="tool-overview" data-reveal>
              <ProjectMark id={current.id} />
              <h1 ref={heading} tabIndex={-1}>{current.title}</h1><p>{current.description}</p>
              {current.id === "job-pipeline" && <div className="hero-actions">
                <a className="button" href="#job-pipeline" onClick={() => setSampleRun((count) => count + 1)}>Try a sample <ArrowDown size={15} aria-hidden="true" /></a>
                <a className="button secondary-button" href="/job-application-template.md" download>Download template</a>
                <a className="button secondary-button" href="#resources">Run your own copy</a>
              </div>}
              <p className="tool-meta">{current.status}</p>
            </section>
            {current.id === "job-pipeline" && <><PipelineDemo key={sampleRun} /><JobResources /></>}
            {current.id === "output-eval" && <OutputEval />}
            {current.id === "inference" && <section className="eval-panel" data-reveal>
              <h2>Experiment plan</h2><p>Compare reasoning, retrieval, and tool calls across the same tasks. Measure completion, latency, and cost per successful task.</p>
              <p><a className="text-link" href="https://arxiv.org/abs/2305.05176">FrugalGPT</a> · <a className="text-link" href="https://arxiv.org/abs/2406.18665">RouteLLM</a></p>
            </section>}
            {current.id === "nas" && <section className="eval-panel" data-reveal><h2>Evaluation plan</h2><p>Measure retrieval time and verify restores using a sample collection.</p></section>}
            {current.id === "stillnote" && <section className="eval-panel" data-reveal><h2>Evaluation plan</h2><p>Test whether a journal entry survives a reload and can be exported without changing its content.</p></section>}
          </>
        ) : (
          <>
            <section className="lab-intro" data-reveal>
              <div><h1 ref={heading} tabIndex={-1}>Toolboard</h1><p>Try a tool, explore a project, or find a template for your own workflow.</p></div>
              <FlaskConical size={58} strokeWidth={1.2} aria-hidden="true" />
            </section>
            <label className="tool-search">Search projects<input type="search" value={filter} onChange={(event) => setFilter(event.target.value)} /></label>
            <div className="tool-catalog" aria-label="Tool catalog">
              {filtered.map((item) => <article key={item.id} data-reveal>
                <ProjectMark id={item.id} /><h2>{item.title}</h2><p>{item.description}</p>
                <a className="text-link" href={`?project=${item.id}`} onClick={openProject}>{item.id === "output-eval" ? "Open tool" : "View project"} <ArrowUpRight size={15} aria-hidden="true" /></a>
              </article>)}
            </div>
            {!filtered.length && <p role="status">No projects match your search.</p>}
          </>
        )}
      </div>
    </main>
  );
}
