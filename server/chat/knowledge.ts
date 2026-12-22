import {
  certifications,
  education,
  experiences,
  profile,
  projects,
  skillCategories,
} from "../../shared/portfolio.js";

export interface Chunk {
  id: string;
  title: string;
  text: string;
}

/** One chunk per fact-sized topic, plus overviews so "list all…" questions work. */
export const chunks: Chunk[] = [
  {
    id: "profile",
    title: "About Manjunath (summary, introduction, who he is)",
    text: `${profile.name}. ${profile.headline}. Location: ${profile.location}. Experience: ${profile.experience}. Specialization: ${profile.specialization}.`,
  },
  ...profile.about.map((text, i) => ({
    id: `about-${i + 1}`,
    title: "About Manjunath, in his own words",
    text,
  })),
  {
    id: "contact",
    title: "Contact details (reach, hire, email, phone, social links)",
    text: `Email: ${profile.email}. Phone: ${profile.phone}. LinkedIn: ${profile.linkedin}. GitHub: ${profile.github}. Location: ${profile.location}. The website also has a contact form and a resume download button.`,
  },
  {
    id: "education",
    title: "Education (degree, college, university, study, graduation)",
    text: `${education.degree}, ${education.school}, ${education.period}. Coursework: ${education.coursework.join(", ")}.`,
  },
  {
    id: "experience-overview",
    title: "Work experience overview (jobs, career, companies, employers)",
    text: experiences
      .map((e) => `${e.title} at ${e.company} (${e.type}, ${e.location}, ${e.period})`)
      .join("; "),
  },
  ...experiences.flatMap((e, i) =>
    e.description.map((text, j) => ({
      id: `experience-${i + 1}-${j + 1}`,
      title: `${e.title} at ${e.company}, ${e.period}`,
      text,
    })),
  ),
  {
    id: "projects-overview",
    title: "All projects (portfolio, things he built)",
    text: projects.map((p) => p.title).join("; "),
  },
  ...projects.map((p, i) => ({
    id: `project-${i + 1}`,
    title: `Project: ${p.title}`,
    text: [
      p.description,
      `Technologies: ${p.technologies.join(", ")}.`,
      p.demoLink && `Demo: ${p.demoLink}`,
      p.codeLink && `Code: ${p.codeLink}`,
    ]
      .filter(Boolean)
      .join(" "),
  })),
  ...skillCategories.map((s, i) => ({
    id: `skills-${i + 1}`,
    title: `Skills: ${s.title} (tech stack, tools, technologies)`,
    text: `${s.description} ${s.items.join("; ")}.`,
  })),
  {
    id: "certifications",
    title: "Certifications (certificates, courses, training)",
    text: certifications.map((c) => `${c.title}, ${c.issuer}, ${c.date}`).join("; "),
  },
];
