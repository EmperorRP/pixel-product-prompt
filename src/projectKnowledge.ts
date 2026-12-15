import { studies } from "./caseStudies";
import { projects } from "./projectIndex";

interface Fact {
  id: string;
  questions: string[];
  text: string;
  source: string;
  path: string;
}

const brightstar = studies[0];

export const projectFacts: Fact[] = [
  {
    id: "projects",
    questions: ["What projects can I explore?", "What projects has Rahul built?", "Show me Rahul's work and personal projects"],
    text: "The portfolio covers Brightstar’s tablet scanner, an AI review workflow for SharkNinja, and Maverick’s document assistant. Personal projects include the Job Application Pipeline, Output Eval, Stillnote, and planned work on inference cost and NAS-backed memory.",
    source: "Portfolio",
    path: "/",
  },
  ...studies.map((study): Fact => ({
    id: study.id,
    questions: [`What did Rahul build at ${study.organization}?`, `Tell me about ${study.id}`, study.title],
    text: [study.summary, study.sections[1][1]].join(" ").replace(/\bI\b/g, "Rahul"),
    source: study.organization,
    path: study.id === "brightstar" ? "/projects/brightstar/" : "/work/",
  })),
  {
    id: "brightstar-latency",
    questions: ["How much faster was the Brightstar scanner?", "What were the Brightstar benchmark results?", "What were the latency and F1 results for the lottery scanner?", "How did the tablet scanner speed improve?"],
    text: `The Brightstar pipeline’s median server latency went from 2.41 s to 0.84 s. ${brightstar.sections[2][1].replace(/\bI\b/g, "Rahul")}`,
    source: "Brightstar benchmark",
    path: "/projects/brightstar/",
  },
  {
    id: "brightstar-stack",
    questions: ["What technologies did Rahul use at Brightstar?", "What is the tech stack of the Brightstar tablet scanner?"],
    text: `The documented Brightstar stack includes ${brightstar.stack.join(", ")}. The team adopted the pipeline’s interfaces across Python, Kotlin, and Dart.`,
    source: "Brightstar stack",
    path: "/projects/brightstar/",
  },
  {
    id: "job-pipeline",
    questions: ["How does the job application pipeline work?", "How do I try the job application workflow?", "Does the job application pipeline submit applications?"],
    text: "The pipeline verifies a posting, prepares a tailored application packet, and pauses for applicant review. The tracker records the outcome after the applicant confirms submission. The public demo uses fictional data and offers a downloadable worksheet.",
    source: "Job Application Pipeline",
    path: "/tools/?project=job-pipeline",
  },
  ...([
    ["stillnote", ["What is Stillnote?", "Can I use Rahul’s local-first journaling app?"]],
    ["output-eval", ["What does Output Eval do?", "Can I check extracted JSON against a reference?"]],
    ["inference", ["What research is Rahul planning on inference costs?", "How will Rahul study reasoning versus retrieval and tool calls?"]],
    ["nas", ["What is Rahul planning for the NAS?", "What is Rahul’s self-hosted shared memory project?"]],
  ] as const).flatMap(([id, questions]): Fact[] => {
    const project = projects.find((item) => item.id === id);
    if (!project) return [];
    return [{
      id: project.id,
      questions: [...questions],
      text: `${project.description} Status: ${project.status.toLowerCase()}.`,
      source: project.title,
      path: `/tools/?project=${project.id}`,
    }];
  }),
];

export const suggestedQuestions = [
  projectFacts[0].questions[0],
  "How much faster was the Brightstar scanner?",
  "How does the job application pipeline work?",
];

function normalize(text: string) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

export function exactMatch(question: string) {
  const normalized = normalize(question);
  return projectFacts.find((fact) => fact.questions.some((example) => normalize(example) === normalized));
}
