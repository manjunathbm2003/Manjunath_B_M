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
      location: "India",
      period: "2024 – Present",
      description: [
        "Built a data-driven analysis & planning tool integrating JIRA API, Excel, and an Ollama LLM backend for natural language Q&A over project data.",
        "Designed an intent classification system — mapping prompts to dedicated processing functions for precise, structured responses without hallucination.",
        "Implemented multi-turn context memory (2–3 prior prompts) and an LLM-powered JIRA ticket summariser for concise, readable outputs.",
        "Developed a log-processing automation script that reads read-before/read-after log files across iterations and exports structured results to Excel.",
        "Contributed to BMW automotive systems integration — ECU development, system optimisation, and compliance testing to BMW quality standards.",
        "Promoted from Associate Engineer to Engineer while delivering production-grade AI tools that reduced manual effort across the team.",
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