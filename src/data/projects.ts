import { Project } from "@/types/types";

const projects: Project[] = [
  {
    title: "noQ",
    description:
      "Booking and queue-free service built by a three-person team, with Clean Architecture and DDD.",
    codeLink: "https://github.com/Muhammad0830",
    link: "https://no-q-bay.vercel.app/",
    categories: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Supabase"],
    createdAt: "2026",
    image: "/images/noq.png",
  },
  {
    title: "Learnie",
    description:
      "Multi-tenant university learning platform for admins, teachers and students.",
    codeLink: "https://github.com/Muhammad0830",
    link: "#",
    categories: ["Next.js", "React", "Express.js", "MySQL", "JWT"],
    createdAt: "2025",
    image: "/images/learnie.png",
  },
  {
    title: "NewsPortal",
    description:
      "Multilingual news platform with public articles and a complete administration panel.",
    codeLink: "https://github.com/Muhammad0830",
    link: "#",
    categories: ["Next.js", "TypeScript", "Node.js", "MySQL"],
    createdAt: "2025",
    image: "/images/newsportal.png",
  },
  {
    title: "Parents",
    description:
      "University notification platform with web and mobile clients, OTP login and push notifications.",
    codeLink: "https://github.com/Muhammad0830",
    link: "https://parents.jdu.uz",
    categories: ["React Native", "Next.js", "Express.js", "AWS Cognito"],
    createdAt: "2025",
    image: "/images/parents.png",
  },
];

export default projects;
