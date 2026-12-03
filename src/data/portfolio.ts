export const portfolio = {
  name: "Asif Khan",
  role: "Software Engineering Student · Full-Stack Developer · AI Automation Enthusiast",
  location: "Pakistan",
  headline: "Building Digital Experiences & Intelligent Solutions",
  introduction:
    "I’m a Software Engineering student focused on building modern web applications, SaaS products, and AI-powered automation systems.",
  githubUrl: "https://github.com/asifkhan-io",
  linkedinUrl: null as string | null,
  email: "your.email@example.com",
  navigation: [
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Experience", href: "#experience" },
    { label: "Contact", href: "#contact" },
  ],
  skillGroups: [
    {
      name: "Frontend",
      skills: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS"],
    },
    {
      name: "Backend",
      skills: [
        "Node.js",
        "REST APIs",
        "PostgreSQL",
        "Drizzle ORM",
        "Neon",
        "Supabase",
        "Auth.js",
      ],
    },
    {
      name: "AI & Automation",
      skills: ["OpenAI APIs", "AI Agents", "Make.com", "Zapier"],
    },
    {
      name: "Tools",
      skills: ["Git", "GitHub", "VS Code", "WebStorm"],
    },
  ],
  projects: [
    {
      name: "Clinova",
      description: "Multi-tenant clinic appointment booking SaaS.",
      category: "SaaS",
      theme: "mint",
      stack: ["Add verified project stack"],
      repositoryUrl: null as string | null,
      demoUrl: null as string | null,
    },
    {
      name: "NotesApp",
      description: "Full-stack notes application.",
      category: "Web application",
      theme: "violet",
      stack: ["Add verified project stack"],
      repositoryUrl: null as string | null,
      demoUrl: null as string | null,
    },
    {
      name: "AI Chatbot",
      description: "AI-powered chatbot application.",
      category: "AI application",
      theme: "blue",
      stack: ["Add verified project stack"],
      repositoryUrl: null as string | null,
      demoUrl: null as string | null,
    },
  ],
  experience: [
    {
      title: "Software Engineering studies",
      type: "Education",
      description:
        "Building a strong foundation in software engineering while exploring full-stack development and AI automation.",
    },
    {
      title: "Learning through projects",
      type: "Ongoing",
      description:
        "Developing practical web application and SaaS ideas as a way to keep learning, experiment, and solve real-world problems.",
    },
  ],
};

export type PortfolioProject = (typeof portfolio.projects)[number];
