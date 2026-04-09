import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import type { LucideIcon } from "lucide-react";
import {
  Activity,
  Bot,
  Camera,
  Droplets,
  ExternalLink,
  Flame,
  Github,
  Hand,
  LockKeyhole,
  Package,
  ScanFace,
  Smartphone,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type ProjectVisualId =
  | "smart-hand-gloves"
  | "autonomous-delivery-robot"
  | "smart-access-esp32-cam"
  | "fire-fighting-robot"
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
  "fire-fighting-robot": {
    primary: Flame,
    secondary: Droplets,
    panel: "bg-gradient-to-br from-orange-950/80 via-card to-red-950/60",
    primaryClass: "text-orange-300",
    secondaryClass: "text-sky-200/85",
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
      title: "Smart Hand Gloves",
      description:
        "Designed for paralyzed individuals, these gloves convert hand signs into commands using MPU6050 accelerometer and gyroscope with microcontrollers for real-time motion analysis.",
      visualId: "smart-hand-gloves",
      technologies: ["Arduino", "MPU6050", "Embedded C", "Sensors"],
      codeLink: "https://github.com/manjunathbm2003/Embedded/tree/main/IoT%20based%20Hand%20Gloves", // Add your GitHub link here
      type: "web",
    },
    {
      title: "Autonomous Delivery Robot",
      description:
        "A robot prototype capable of delivering packages without human intervention, equipped with sensors and navigation algorithms for autonomous navigation and obstacle avoidance.",
      visualId: "autonomous-delivery-robot",
      technologies: ["ROS", "Python", "Sensors", "Navigation"],
      codeLink: "", // Add your GitHub link here
      type: "mobile",
    },
    {
      title: "Smart Access System using ESP32 Cam",
      description:
        "An access control system using ESP32 Cam that unlocks when an authorized face is detected, utilizing facial recognition technology for enhanced security.",
      visualId: "smart-access-esp32-cam",
      technologies: ["ESP32", "OpenCV", "Face Recognition", "Embedded C"],
      codeLink: "", // Add your GitHub link here
      type: "web",
    },
    {
      title: "Fire Fighting Robot",
      description:
        "A robot prototype that detects fire within a specific range and sprays water to extinguish it, equipped with flame sensors and water pump for autonomous fire suppression.",
      visualId: "fire-fighting-robot",
      technologies: ["Arduino", "Flame Sensors", "Water Pump", "Robotics"],
      codeLink: "https://github.com/manjunathbm2003/Embedded/tree/main/Fire_Fighting_Robot", // Add your GitHub link here
      type: "web",
    },
    {
      title: "Face Detection using OpenCV",
      description:
        "A Python project using OpenCV to detect human faces with computer vision techniques for real-time face identification and tracking, applicable in security and surveillance.",
      visualId: "face-detection-opencv",
      technologies: ["Python", "OpenCV", "Computer Vision", "Machine Learning"],
      codeLink: "", // Add your GitHub link here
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
            A showcase of innovative embedded systems, robotics, and IoT projects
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
                  <Button
                    variant="ghost"
                    size="sm"
                    className="flex items-center text-portfolio-primary hover:text-portfolio-primary/80 font-semibold p-0"
                  >
                    {project.type === "mobile" ? (
                      <Smartphone className="mr-2 h-4 w-4" />
                    ) : (
                      <ExternalLink className="mr-2 h-4 w-4" />
                    )}
                    {project.type === "mobile" ? "App Store" : "Live Demo"}
                  </Button>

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
