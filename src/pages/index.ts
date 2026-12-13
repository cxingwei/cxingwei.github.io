import type { ReactNode } from "react";
import { hobbies } from "../content";
import Experience from "./Experience";
import Hobbies from "./Hobbies";
import Intro from "./Intro";
import Projects from "./Projects";

/** Nav order; the first entry is the landing page. */
export const pages: Record<string, () => ReactNode> = {
  intro: Intro,
  experience: Experience,
  projects: Projects,
  ...(hobbies.length > 0 ? { hobbies: Hobbies } : {}),
};
