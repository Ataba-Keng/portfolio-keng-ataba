export type Accent = "coral" | "violet" | "cyan" | "mango" | "rose";

export type Project = {
  title: string;
  description: string;
  metric: string;
  stack: string[];
  repo: string;
  accent: Accent;
};

export type SkillGroup = {
  title: string;
  accent: "coral" | "violet" | "cyan";
  skills: string[];
};

export type PortfolioContent = {
  hero: {
    stats: { value: string; label: string }[];
  };
  about: {
    timeline: { period: string; role: string; detail: string }[];
  };
  projects: Project[];
  skillGroups: SkillGroup[];
  socials: {
    email: string;
    github: string;
    linkedin: string;
    phone: string;
  };
};
