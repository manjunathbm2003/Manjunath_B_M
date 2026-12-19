import { useRef } from "react";
import { motion, useInView } from "framer-motion";

interface SkillCategory {
  title: string;
  description: string;
  items: string[];
}

export default function SkillsSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  const skillCategories: SkillCategory[] = [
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

  const headerInView = useInView(sectionRef, { once: true, margin: "-80px" });
  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.08, delayChildren: 0.15 },
    },
  };
  const item = { hidden: { opacity: 0, y: 16 }, visible: { opacity: 1, y: 0 } };

  return (
    <section id="skills" className="py-16 sm:py-20 bg-muted/30" ref={sectionRef}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-10 sm:mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">Skills & Expertise</h2>
          <motion.div
            className="w-24 h-1 bg-portfolio-primary mx-auto rounded-full section-title-underline"
            initial={{ scaleX: 0 }}
            animate={headerInView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.5 }}
            style={{ transformOrigin: "center" }}
          />
          <p className="text-xl text-muted-foreground mt-6 max-w-3xl mx-auto">
            How I apply engineering work—grouped by focus, not ranked scores
          </p>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-2 gap-6 lg:gap-8"
          variants={container}
          initial="hidden"
          animate={headerInView ? "visible" : "hidden"}
        >
          {skillCategories.map((category, index) => (
            <motion.article
              key={index}
              variants={item}
              className="bg-card border border-border rounded-xl p-6 sm:p-8 card-circuit-border flex flex-col hover-lift"
            >
              <h3 className="text-xl font-semibold text-foreground mb-2">{category.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-5">{category.description}</p>
              <ul className="space-y-3 mt-auto">
                {category.items.map((line, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-foreground/90 leading-relaxed">
                    <span
                      className="w-2 h-2 bg-portfolio-primary rounded-full mt-1.5 flex-shrink-0"
                      aria-hidden
                    />
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
