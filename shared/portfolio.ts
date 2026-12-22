/**
 * Portfolio content, shared by the page sections and the chatbot.
 * Edit it here and both stay in sync.
 */

export interface Experience {
  title: string;
  company: string;
  location: string;
  period: string;
  description: string[];
  type: "full-time" | "internship" | "freelance";
}

export const experiences: Experience[] = [
  {
    title: "Engineer",
    company: "L&T Technology Services",
    location: "Bengaluru, India",
    period: "2024 – Present",
    description: [
      "Independently built a Python tool integrating the Jira REST API, Excel automation, and interactive HTML reporting; it supports 6–12 testers across six products and has been in continuous use for about a year.",
      "Automated weekly reporting from Jira test, execution, and defect data, saving each tester approximately 30–60 minutes per product per cycle and eliminating manual report compilation.",
      "Extended the tool for monthly I-Step planning and execution tracking, including Jira test-plan creation, test-case selection, effort/FTE estimates, risk, and coverage tracking.",
      "Integrated local Ollama models (Llama 3.2, Gemma, Phi-4), developed agent workflows, and configured Jira MCP with read-only access; delivered a FastAPI web app with authentication and sessions, containerized with Docker for LAN access.",
      "Automated pre-/post-flash log analysis across 100+ iterations, checking boot slots, network IP configuration, and software identification, then consolidating results into Excel.",
      "Performed ECU software validation, flashing, UDS diagnostics, and stability testing; reproduced defects and reported them through Jira.",
    ],
    type: "full-time"
  },
  {
    title: "Intern",
    company: "Yolabs",
    location: "India",
    period: "April 2024 – June 2024",
    description: [
      "Worked on robotics projects using ROS and RTOS.",
      "Assisted in development and testing of robotic systems for real-world applications.",
    ],
    type: "internship"
  },
  {
    title: "Freelancer – Electronics Projects",
    company: "Independent",
    location: "Remote",
    period: "2022 – 2024",
    description: [
      "Completed 15+ electronics projects including microcontroller-based systems and IoT applications.",
      "Developed expertise in hardware-software integration, debugging, and prototyping.",
    ],
    type: "freelance"
  }
];

export interface Certification {
  title: string;
  issuer: string;
  date: string;
  description?: string;
  link?: string;
}

export const certifications: Certification[] = [
  {
    title: "Functional Safety and ISO 26262",
    issuer: "Udemy",
    date: "January 2025",
  },
  {
    title: "IoT Foundations: Operating Systems Fundamentals",
    issuer: "LinkedIn Learning",
    date: "February 2024",
  },
  {
    title: "Learning FPGA Development",
    issuer: "LinkedIn Learning", 
    date: "September 2023",
  }
];

export interface SkillCategory {
  title: string;
  description: string;
  items: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    title: "AI, LLMs & agents",
    description: "Local model integration and agent workflows for practical planning and analysis.",
    items: [
      "Ollama: Llama 3.2, Gemma, and Phi-4",
      "Prompt engineering and agent orchestration",
      "GitHub Copilot custom instructions and skills",
      "Model Context Protocol (MCP); Jira configured read-only",
    ],
  },
  {
    title: "Data & automation",
    description: "Automation that turns Jira, test, defect, and ECU log data into useful reports.",
    items: [
      "Python",
      "Jira REST API and batch scripting (.BAT)",
      "Pandas, openpyxl, and Excel automation",
      "Log parsing, HTML reporting, and data visualization",
    ],
  },
  {
    title: "Applications & deployment",
    description: "Internal web tools packaged for authenticated access across a local network.",
    items: [
      "FastAPI and REST APIs",
      "Authentication and session management",
      "Docker and containerization",
      "LAN deployment",
    ],
  },
  {
    title: "Planning, validation & tools",
    description: "Automotive test planning and validation, backed by practical engineering tools.",
    items: [
      "Test coverage, execution tracking, and effort/FTE estimation",
      "Risk analysis, ECU software validation, and UDS diagnostics",
      "ECU flashing, defect reporting, and stability testing",
      "Jira, E-Sys, EDIABAS, DLT Viewer, Wireshark, PuTTY, WinSCP",
      "Embedded systems, ROS, RTOS, and electronics prototyping",
    ],
  },
];

export type ProjectVisualId =
  | "jira-ai-analysis-tool"
  | "local-llm-web-app"
  | "log-automation-script"
  | "personal-portfolio-website"
  | "smart-hand-gloves"
  | "autonomous-delivery-robot"
  | "smart-access-esp32-cam"
  | "face-detection-opencv";

export interface Project {
  title: string;
  description: string;
  visualId: ProjectVisualId;
  technologies: string[];
  demoLink?: string;
  codeLink?: string;
  type: "web" | "mobile";
}

export const projects: Project[] = [
  {
    title: "Jira Reporting & Planning Automation",
    description:
      "Built Jira-integrated weekly HTML reporting and monthly I-Step planning for six products. Used by 6–12 testers, the reporting automation saves each tester about 30–60 minutes per product every weekly cycle and has remained in continuous use for about a year.",
    visualId: "jira-ai-analysis-tool",
    technologies: ["Python", "Jira REST API", "Excel", "HTML reporting"],
    type: "web",
  },
  {
    title: "Local LLM Agents & Planning Web App",
    description:
      "Integrated local Ollama models for planning and analysis, designed agent workflows, and configured Jira MCP with read-only access. Delivered a FastAPI web app with authentication and session handling, containerized with Docker and deployed on a local network.",
    visualId: "local-llm-web-app",
    technologies: ["Ollama", "MCP", "FastAPI", "Docker"],
    type: "web",
  },
  {
    title: "Log Automation Script",
    description:
      "Analyzes pre- and post-flash logs across 100+ iterations, checking boot slots, network IP configuration, and software identification, then consolidating results in one Excel report.",
    visualId: "log-automation-script",
    technologies: ["Python", "openpyxl", "Log parsing"],
    type: "web",
  },
  {
    title: "Personal Portfolio Website",
    description:
      "Designed and deployed a personal portfolio website on Vercel to present engineering experience and project work.",
    visualId: "personal-portfolio-website",
    technologies: ["React", "Vercel"],
    demoLink: "https://manjunath-b-m.vercel.app",
    type: "web",
  },
  {
    title: "Smart Hand Gloves",
    description:
      "Designed smart gloves using MPU6050-based gesture control, combining motion sensing and microcontroller-based processing.",
    visualId: "smart-hand-gloves",
    technologies: ["MPU6050", "Microcontroller", "Embedded C"],
    codeLink: "https://github.com/manjunathbm2003/Embedded/tree/main/IoT%20based%20Hand%20Gloves",
    type: "web",
  },
  {
    title: "Autonomous Delivery Robot",
    description:
      "Prototyped an autonomous delivery robot with obstacle avoidance.",
    visualId: "autonomous-delivery-robot",
    technologies: ["Sensors", "Navigation algorithms", "Robotics"],
    type: "mobile",
  },
  {
    title: "Smart Access System",
    description:
      "Built an ESP32-CAM smart access system using face recognition for access control.",
    visualId: "smart-access-esp32-cam",
    technologies: ["ESP32-CAM", "Facial recognition", "Embedded C"],
    type: "web",
  },
  {
    title: "Face Detection",
    description:
      "Implemented real-time face detection using Python and OpenCV.",
    visualId: "face-detection-opencv",
    technologies: ["Python", "OpenCV", "Computer vision"],
    type: "web",
  },
];

export const profile = {
  name: "Manjunath B M",
  headline:
    "AI & Automation Engineer @ L&T Technology Services | Automotive Tooling, Local LLMs & ECU Validation",
  about: [
    "I'm an AI & Automation Engineer with 2+ years of experience across Python automation, Jira reporting and planning, local LLM workflows, and automotive ECU validation. At L&T Technology Services, I built a Jira-to-HTML reporting and planning tool used by 6–12 testers across six products. It saves each tester around 30–60 minutes per product during every weekly reporting cycle and has been in continuous use for about a year.",
    "I also integrated local Ollama models and Jira MCP workflows, then delivered a FastAPI web app with authentication and session handling in Docker for local-network access. My automotive work includes ECU flashing, UDS diagnostics, stability testing, and log analysis across 100+ iterations. I bring an Electronics & Communication Engineering foundation and hands-on project experience in robotics, embedded systems, and IoT.",
  ],
  location: "Mysore, Karnataka",
  experience: "2+ Years",
  specialization: "AI & automation · Local LLMs · ECU validation",
  email: "bmm0798@gmail.com",
  phone: "+91 9945761637",
  linkedin: "https://linkedin.com/in/manjunath-b-m",
  github: "https://github.com/manjunathbm2003/Embedded",
};

/** From the resume; the About section shows only the short degree name. */
export const education = {
  degree: "B.E. Electronics & Communication Engineering",
  shortDegree: "B.E. Electronics & Communication",
  school: "Vidyavardhaka College of Engineering",
  period: "2020 – 2024",
  coursework: [
    "Embedded Systems",
    "Microcontrollers",
    "Communication Protocols (SPI, I2C, UART, CAN)",
    "Robotics",
    "RTOS",
  ],
};
