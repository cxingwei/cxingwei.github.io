import ncs from "./assets/logos/ncs.svg";
import ntu from "./assets/logos/ntu.svg";
import ncsLunch from "./assets/photos/ncs-lunch.jpg";
import me from "./assets/photos/me.jpg";

export type Experience = {
  org: string;
  logo?: string;
  role: string;
  period: string;
  stack: string[];
  points: string[];
  photo?: { src: string; alt: string };
};
export type Project = { name: string; href: string; stack: string[]; summary: string };
export type Hobby = { name: string; note: string };

export const name = "Xingwei Chen";
export const photo = me;

// TODO: confirm interests.
export const about = "Y3 Computer Science student at NTU, interested in applied AI and distributed systems.";

export const links = [
  { label: "github", href: "https://github.com/cxingwei" },
  { label: "linkedin", href: "https://linkedin.com/in/cxingwei" },
];

export const experience: Experience[] = [
  {
    org: "NCS Group",
    logo: ncs,
    role: "Applied AI Engineer Intern",
    period: "May 2026 – Present",
    stack: ["Python", "AWS Lambda", "S3", "Bedrock", "Terraform", "React"],
    points: [
      "Shipped a GenAI agent on MOM's website from POC to production for ~3.9M workers.",
      "Built a daily pipeline that crawls and scrapes live web data into the agent's RAG knowledge base.",
      "Built the chatbot's frontend on Amazon Connect: real-time chat, suggested prompts, message feedback, chat ratings and PDF transcripts.",
    ],
    photo: { src: ncsLunch, alt: "Lunch with the NCS team" },
  },
  {
    org: "Nanyang Technological University",
    logo: ntu,
    role: "Undergraduate Researcher",
    period: "Aug 2025 – Present",
    stack: ["C++", "OpenGL"],
    points: ["Building teeth segmentation for 3D dental scans, so dentists annotate less by hand."],
  },
  {
    org: "HyScale Lab",
    role: "Software Engineer",
    period: "Nov 2025 – Feb 2026",
    stack: ["Python", "vLLM", "Shell", "HPC"],
    points: ["Load-tested multimodal LLMs on vLLM with 500+ concurrent requests and profiled KV cache fragmentation."],
  },
];

export const projects: Project[] = [
  {
    name: "Distributed Bank System",
    href: "https://github.com/cxingwei/sc4051-bank-system",
    stack: ["Java", "Go", "UDP"],
    summary: "UDP banking system with a custom RPC layer, at-least-once / at-most-once semantics and retransmission with backoff.",
  },
  {
    name: "Rate My Address",
    href: "https://github.com/cxingwei/sc2006-ratemyaddress",
    stack: ["React", "Express", "MongoDB"],
    summary: "Scores Singapore addresses by nearby amenities and weather across a 225k-row data.gov.sg dataset.",
  },
  {
    name: "BTO Management System",
    href: "https://github.com/cxingwei/BTO_Project",
    stack: ["Java"],
    summary: "Led a team of 5 building a multi-role system for BTO applications and enquiries.",
  },
];

// The hobbies page is hidden from the nav while this is empty.
export const hobbies: Hobby[] = [];
