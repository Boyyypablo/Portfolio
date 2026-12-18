export type SkillIcon = {
  src: string;
  alt: string;
  /** Fundo do círculo do logo */
  bg?: string;
  /** object-fit / padding do logo */
  className?: string;
};

export const aiIcons: SkillIcon[] = [
  { src: "/figma/skills/git-worktree.png", alt: "Git Worktree", bg: "#F4F7FA", className: "object-contain p-2" },
  { src: "/figma/skills/mcp.png", alt: "MCP", bg: "#000000", className: "object-cover" },
  { src: "/figma/skills/llm.png", alt: "LLM", bg: "#FFFFFF", className: "object-cover" },
  { src: "/figma/skills/cursor.png", alt: "Cursor", bg: "#12110E", className: "object-cover" },
  { src: "/figma/skills/ollama.svg", alt: "Ollama", bg: "#FFFFFF", className: "object-contain p-[22%]" },
  { src: "/figma/skills/claude.svg", alt: "Claude", bg: "#FFFFFF", className: "object-contain p-[22%]" },
];

export const dataIcons: SkillIcon[] = [
  { src: "/figma/skills/powerbi.svg", alt: "Power BI", bg: "transparent", className: "object-cover" },
  { src: "/figma/skills/grafana.svg", alt: "Grafana", bg: "#FFFFFF", className: "object-contain p-[18%]" },
  { src: "/figma/skills/databricks.svg", alt: "Databricks", bg: "#FFFFFF", className: "object-contain p-[18%]" },
  { src: "/figma/skills/python.svg", alt: "Python", bg: "#FFFFFF" },
  { src: "/figma/skills/postgresql.svg", alt: "SQL", bg: "#FFFFFF" },
  { src: "/figma/skills/microsoftsqlserver.svg", alt: "SQL Server", bg: "#FFFFFF", className: "object-contain p-[18%]" },
  { src: "/figma/skills/database.svg", alt: "Modelagem de dados", bg: "transparent", className: "object-cover" },
];

export const devIcons: SkillIcon[] = [
  { src: "/figma/skills/oracle.svg", alt: "Oracle APEX", bg: "#FFFFFF" },
  { src: "/figma/skills/nodedotjs.svg", alt: "Node.js", bg: "#FFFFFF" },
  { src: "/figma/skills/express.svg", alt: "Express", bg: "#FFFFFF" },
  { src: "/figma/skills/nestjs.svg", alt: "NestJS", bg: "#FFFFFF", className: "object-contain p-[18%]" },
  { src: "/figma/skills/rest.png", alt: "APIs REST", bg: "#FFFFFF", className: "object-contain p-[10%]" },
  { src: "/figma/skills/react.svg", alt: "React", bg: "#20232A" },
  { src: "/figma/skills/nextdotjs.svg", alt: "Next.js", bg: "#FFFFFF", className: "object-contain p-[18%]" },
  { src: "/figma/skills/typescript.svg", alt: "TypeScript", bg: "#FFFFFF" },
];

export const designIcons: SkillIcon[] = [
  { src: "/figma/skills/figma.svg", alt: "Figma", bg: "#FFFFFF" },
  { src: "/figma/skills/uiux.png", alt: "UI/UX", bg: "#FFFFFF", className: "object-contain p-[12%]" },
  { src: "/figma/skills/landing.png", alt: "Landing pages", bg: "#FFFFFF", className: "object-contain p-[10%]" },
];

export const toolsIcons: SkillIcon[] = [
  { src: "/figma/skills/github.svg", alt: "Git / GitHub", bg: "#FFFFFF" },
  { src: "/figma/skills/gitlab.svg", alt: "GitLab", bg: "#FFFFFF", className: "object-contain p-[18%]" },
  { src: "/figma/skills/docker.svg", alt: "Docker", bg: "#FFFFFF", className: "object-contain p-[16%]" },
  { src: "/figma/skills/portainer.svg", alt: "Portainer", bg: "#FFFFFF", className: "object-contain p-[16%]" },
  { src: "/figma/skills/jenkins.svg", alt: "Jenkins CI/CD", bg: "#FFFFFF", className: "object-contain p-[14%]" },
  { src: "/figma/skills/uptimekuma.svg", alt: "Uptime Kuma", bg: "#FFFFFF", className: "object-contain p-[18%]" },
  { src: "/figma/skills/scrum.svg", alt: "Scrum", bg: "transparent", className: "object-cover" },
  { src: "/figma/skills/trello.svg", alt: "Kanban", bg: "#FFFFFF" },
  { src: "/figma/skills/word.png", alt: "Word", bg: "transparent", className: "object-cover" },
  { src: "/figma/skills/excel.png", alt: "Excel", bg: "#FFFFFF", className: "object-contain p-[12%]" },
  { src: "/figma/skills/teams.png", alt: "Teams", bg: "#FFFFFF", className: "object-contain p-[12%]" },
  { src: "/figma/skills/powerautomate.svg", alt: "Power Automate", bg: "#FFFFFF", className: "object-contain p-[14%]" },
];

export const osIcons: SkillIcon[] = [
  { src: "/figma/skills/linux.svg", alt: "Linux", bg: "#FFFFFF", className: "object-contain p-[16%]" },
  { src: "/figma/skills/apple.svg", alt: "macOS", bg: "#FFFFFF", className: "object-contain p-[20%]" },
  { src: "/figma/skills/windows.svg", alt: "Windows", bg: "#FFFFFF", className: "object-contain p-[20%]" },
];

export const skillGroups = [
  { key: "skills.ai", icons: aiIcons },
  { key: "skills.data", icons: dataIcons },
  { key: "skills.dev", icons: devIcons },
  { key: "skills.tools", icons: toolsIcons },
  { key: "skills.design", icons: designIcons },
  { key: "skills.os", icons: osIcons },
] as const;

export const skillCount = skillGroups.reduce((total, group) => total + group.icons.length, 0);
