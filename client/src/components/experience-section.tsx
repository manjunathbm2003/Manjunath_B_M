import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Building, Calendar, MapPin } from "lucide-react";

interface Experience {
  title: string;
  company: string;
  location: string;
  period: string;
  description: string[];
  type: "full-time" | "internship" | "freelance";
}

export default function ExperienceSection() {
  const experiences: Experience[] = [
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

  const getTypeColor = (type: string) => {
    switch (type) {
      case "full-time":
        return "bg-green-500/20 text-green-400 border border-green-500/30";
      case "internship":
        return "bg-blue-500/20 text-blue-400 border border-blue-500/30";
      case "freelance":
        return "bg-purple-500/20 text-purple-400 border border-purple-500/30";
      default:
        return "bg-muted text-muted-foreground border border-border";
    }
  };

  const getTypeLabel = (type: string) => {
    switch (type) {
      case "full-time":
        return "Full-time";
      case "internship":
        return "Internship";
      case "freelance":
        return "Freelance";
      default:
        return type;
    }
  };

  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
  };
  const cardItem = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <section id="experience" className="py-16 sm:py-20 bg-background" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-10 sm:mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">Professional Experience</h2>
          <motion.div
            className="w-24 h-1 bg-portfolio-primary mx-auto rounded-full section-title-underline"
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.5 }}
            style={{ transformOrigin: "center" }}
          />
          <p className="text-xl text-muted-foreground mt-6 max-w-3xl mx-auto">
            Automotive ECU engineering, AI/LLM tooling, and embedded systems — from validation to production automation
          </p>
        </motion.div>

        <motion.div
          className="space-y-8"
          variants={container}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              variants={cardItem}
              className="bg-card rounded-2xl p-5 sm:p-8 hover-lift shadow-sm border border-border card-circuit-border"
            >
              <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-6">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-2xl font-bold text-foreground">{exp.title}</h3>
                    <span className={`px-3 py-1 rounded-full text-sm font-medium ${getTypeColor(exp.type)}`}>
                      {getTypeLabel(exp.type)}
                    </span>
                  </div>
                  
                  <div className="flex flex-col sm:flex-row sm:items-center gap-4 text-muted-foreground mb-4">
                    <div className="flex items-center gap-2">
                      <Building className="h-4 w-4 text-portfolio-primary" />
                      <span className="font-medium">{exp.company}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-portfolio-primary" />
                      <span>{exp.location}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-portfolio-primary" />
                      <span>{exp.period}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                {exp.description.map((desc, descIndex) => (
                  <div key={descIndex} className="flex items-start gap-3">
                    <div className="w-2 h-2 bg-portfolio-primary rounded-full mt-2 flex-shrink-0"></div>
                    <p className="text-muted-foreground leading-relaxed">{desc}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}