import { studies } from "./caseStudies";

export const categories = ["All", "Tools", "Research", "Hardware"] as const;
export type Category = (typeof categories)[number];

export const brightstar = studies[0];

interface Project {
  id: string;
  title: string;
  description: string;
  category: Exclude<Category, "All">;
  discipline: string;
  status: string;
}

export const projects: Project[] = [
  { id: "output-eval", title: "Output Eval", description: "Check a model response against a known reference.", category: "Tools", discipline: "Evaluation", status: "Runs in your browser" },
  {
    id: "job-pipeline",
    title: "Job Application Pipeline",
    description: "From a verified role to a reviewable application packet.",
    category: "Tools",
    discipline: "Workflow tooling",
    status: "Interactive walkthrough",
  },
  {
    id: "stillnote",
    title: "Stillnote",
    description: "A local-first thought journal and attention tracker.",
    category: "Tools",
    discipline: "Local-first app",
    status: "In development",
  },
  {
    id: "inference",
    title: "Reducing inference cost in LLM agents",
    description: "When should an agent reason, retrieve context or call a tool?",
    category: "Research",
    discipline: "Experimental design",
    status: "Planned study",
  },
  {
    id: "nas",
    title: "NAS and shared memory",
    description: "A proposed memory service backed by personal storage.",
    category: "Hardware",
    discipline: "Self-hosted infrastructure",
    status: "Planned build",
  },
];
