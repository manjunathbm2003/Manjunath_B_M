import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import type { LucideIcon } from "lucide-react";
import {
  Activity,
  Bot,
  Camera,
  Code,
  ExternalLink,
  FileSpreadsheet,
  Github,
  Globe,
  Hand,
  LockKeyhole,
  Package,
  ScanFace,
  ScrollText,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type ProjectVisualId =
  | "jira-ai-analysis-tool"
  | "log-automation-script"
  | "personal-portfolio-website"
  | "smart-hand-gloves"
  | "autonomous-delivery-robot"
  | "smart-access-esp32-cam"
  | "face-detection-opencv";

interface Project {
  title: string;
  description: string;
  visualId: ProjectVisualId;
  technologies: string[];
  demoLink?: string;
  codeLink?: string;
  type: "web" | "mobile";
}

const PROJECT_VISUALS: Record<
  ProjectVisualId,
  {
    primary: LucideIcon;
    secondary?: LucideIcon;
    panel: string;
    primaryClass: string;
    secondaryClass?: string;
  }
> = {
  "jira-ai-analysis-tool": {
    primary: Bot,
    secondary: Sparkles,
    panel: "bg-gradient-to-br from-indigo-950/95 via-card to-violet-950/50",
    primaryClass: "text-indigo-300",
    secondaryClass: "text-violet-200/85",
  },
  "log-automation-script": {
    primary: FileSpreadsheet,
    secondary: ScrollText,
    panel: "bg-gradient-to-br from-amber-950/80 via-card to-orange-950/50",
    primaryClass: "text-amber-300",
    secondaryClass: "text-orange-200/85",
  },
  "personal-portfolio-website": {
    primary: Globe,
    secondary: Code,
    panel: "bg-gradient-to-br from-blue-950/90 via-card to-slate-900",
    primaryClass: "text-blue-300",
    secondaryClass: "text-sky-200/85",
  },
  "smart-hand-gloves": {
    primary: Hand,
    secondary: Activity,
    panel: "bg-gradient-to-br from-emerald-950/95 via-card to-teal-950/40",
    primaryClass: "text-emerald-300",
    secondaryClass: "text-teal-200/80",
  },
  "autonomous-delivery-robot": {
    primary: Package,
    secondary: Bot,
    panel: "bg-gradient-to-br from-slate-900 via-blue-950/70 to-card",
    primaryClass: "text-sky-300",
    secondaryClass: "text-blue-200/85",
  },
  "smart-access-esp32-cam": {
    primary: LockKeyhole,
    secondary: Camera,
    panel: "bg-gradient-to-br from-violet-950/90 via-card to-slate-900",
    primaryClass: "text-violet-300",
    secondaryClass: "text-fuchsia-200/80",
  },
  "face-detection-opencv": {
    primary: ScanFace,
    panel: "bg-gradient-to-br from-cyan-950/85 via-card to-slate-900",
    primaryClass: "text-cyan-300",
  },
};

function ProjectFeaturedVisual({ id, title }: { id: ProjectVisualId; title: string }) {
  const v = PROJECT_VISUALS[id];
  const Primary = v.primary;
  const Secondary = v.secondary;

  return (
    <div
      className={cn("relative h-48 w-full sm:h-64", v.panel)}
      role="img"
      aria-label={`Illustration for ${title}`}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage: `linear-gradient(hsl(217 32% 55%) 1px, transparent 1px),
            linear-gradient(90deg, hsl(217 32% 55%) 1px, transparent 1px)`,
          backgroundSize: "22px 22px",
        }}
      />
      <div className="relative flex h-full items-center justify-center gap-5 sm:gap-8 px-6">
        <Primary
          className={cn("h-16 w-16 shrink-0 sm:h-[4.5rem] sm:w-[4.5rem]", v.primaryClass)}
          strokeWidth={1.15}
          aria-hidden
        />
        {Secondary ? (
          <Secondary
            className={cn("h-12 w-12 shrink-0 sm:h-14 sm:w-14", v.secondaryClass)}
            strokeWidth={1.15}
            aria-hidden
          />
        ) : null}
      </div>
    </div>
  );
}

export default function PortfolioSection() {
  const projects: Project[] = [
    {
      title: "JIRA-Based AI Analysis Tool",
      description:
        "End-to-end NLP pipeline with intent detection, function dispatch, LLM summarisation, and follow-up suggestions — plus multi-turn context memory across 2–3 prompts. Reduced manual data gathering and became a go-to internal tool for project planning Q&A.",
      visualId: "jira-ai-analysis-tool",
      technologies: ["Python", "JIRA API", "Excel", "Ollama"],
      type: "web",
    },
    {
      title: "Log Automation Script",
      description:
        "Parses read-before and read-after log files across many test iterations and auto-populates Excel with relevant entries, replacing tedious manual log review and significantly cutting analysis effort.",
      visualId: "log-automation-script",
      technologies: ["Python", "openpyxl", "Log parsing"],
      type: "web",
    },
    {
      title: "Personal Portfolio Website",
      description:
        "Built and deployed a personal portfolio entirely using Cursor IDE (AI-assisted coding) and hosted live on Vercel — demonstrating ability to ship a complete web project end to end outside of work.",
      visualId: "personal-portfolio-website",
      technologies: ["Cursor IDE", "React", "Vercel"],
      demoLink: "https://manjunath-b-m.vercel.app",
      type: "web",
    },
    {
      title: "Smart Hand Gloves",
      description:
        "Gloves for paralysed individuals that convert hand gestures into commands via real-time motion analysis using an MPU6050 accelerometer and gyroscope with microcontrollers.",
      visualId: "smart-hand-gloves",
      technologies: ["MPU6050", "Microcontroller", "Embedded C"],
      codeLink: "https://github.com/manjunathbm2003/Embedded/tree/main/IoT%20based%20Hand%20Gloves",
      type: "web",
    },
    {
      title: "Autonomous Delivery Robot",
      description:
        "Robot prototype that autonomously navigates, avoids obstacles, and delivers packages to predefined locations without human intervention.",
      visualId: "autonomous-delivery-robot",
      technologies: ["Sensors", "Navigation algorithms", "Robotics"],
      type: "mobile",
    },
    {
      title: "Smart Access System",
      description:
        "Access control system that unlocks only on detecting an authorised face using ESP32-CAM and facial recognition for enhanced security.",
      visualId: "smart-access-esp32-cam",
      technologies: ["ESP32-CAM", "Facial recognition", "Embedded C"],
      type: "web",
    },
    {
      title: "Face Detection",
      description:
        "Real-time face detection and tracking system built with Python and OpenCV, with potential use in security and authentication applications.",
      visualId: "face-detection-opencv",
      technologies: ["Python", "OpenCV", "Computer vision"],
      type: "web",
    },
  ];

  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
  };
  const cardItem = { hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0 } };

  return (
    <section id="portfolio" className="py-16 sm:py-20 bg-muted/30" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-10 sm:mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">
            Featured Projects
          </h2>
          <motion.div
            className="w-24 h-1 bg-portfolio-primary mx-auto rounded-full section-title-underline"
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.5 }}
            style={{ transformOrigin: "center" }}
          />
          <p className="text-xl text-muted-foreground mt-6 max-w-3xl mx-auto">
            AI tooling, automation, embedded systems, robotics, and IoT projects
          </p>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-2 xl:grid-cols-3 gap-8"
          variants={container}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {projects.map((project, index) => (
            <motion.div
              key={index}
              variants={cardItem}
              className="group relative bg-card rounded-2xl overflow-hidden shadow-lg border border-border hover-lift card-circuit-border"
            >
              <div className="relative overflow-hidden">
                <div className="origin-center transition-transform duration-300 group-hover:scale-105">
                  <ProjectFeaturedVisual id={project.visualId} title={project.title} />
                </div>
                <div className="project-overlay absolute inset-0 bg-portfolio-primary/90 opacity-0 group-hover:opacity-100 flex items-center justify-center">
                  <div className="text-center text-white">
                    <ExternalLink className="h-12 w-12 mx-auto mb-4" />
                    <p className="font-semibold">View Project</p>
                  </div>
                </div>
              </div>
              <div className="p-5 sm:p-8">
                <h3 className="text-xl sm:text-2xl font-bold text-foreground mb-2 sm:mb-3">{project.title}</h3>
                <p className="text-muted-foreground mb-4 leading-relaxed">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-3 py-1 bg-portfolio-primary/20 text-portfolio-primary rounded-full text-sm font-medium border border-portfolio-primary/30"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex space-x-4">
                  {project.demoLink && project.demoLink.trim() !== "" ? (
                    <Button
                      variant="ghost"
                      size="sm"
                      className="flex items-center text-portfolio-primary hover:text-portfolio-primary/80 font-semibold p-0"
                      asChild
                    >
                      <a href={project.demoLink} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="mr-2 h-4 w-4" />
                        Live Demo
                      </a>
                    </Button>
                  ) : null}

                  {project.codeLink && project.codeLink.trim() !== "" && (
                    <Button
                      variant="ghost"
                      size="sm"
                      className="flex items-center text-muted-foreground hover:text-portfolio-primary font-semibold p-0"
                      asChild
                    >
                      <a
                        href={project.codeLink}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Github className="mr-2 h-4 w-4" />
                        View Code
                      </a>
                    </Button>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5, duration: 0.4 }}
        >
          <Button className="bg-portfolio-primary text-white px-8 py-4 rounded-lg font-semibold hover:bg-portfolio-primary/90 transition-all duration-300 hover:scale-105 shadow-lg">
            View All Projects
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
