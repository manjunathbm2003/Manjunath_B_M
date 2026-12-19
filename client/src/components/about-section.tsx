import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Code } from "lucide-react";

const stagger = {
  initial: {},
  animate: { transition: { staggerChildren: 0.1, delayChildren: 0.15 } },
};

export default function AboutSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="about" className="py-16 sm:py-20 bg-muted/50" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">About Me</h2>
          <motion.div
            className="w-24 h-1 bg-portfolio-primary mx-auto rounded-full section-title-underline"
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.6 }}
            style={{ transformOrigin: "center" }}
          />
        </motion.div>

        <motion.div
          className="grid lg:grid-cols-2 gap-12 items-center"
          variants={stagger}
          initial="initial"
          animate={isInView ? "animate" : "initial"}
        >
          <div className="space-y-6">
            <motion.h3
              className="text-2xl sm:text-3xl font-semibold text-foreground mb-4 sm:mb-6"
              variants={{ initial: { opacity: 0, x: -20 }, animate: { opacity: 1, x: 0 } }}
            >
              Hello! I&apos;m Manjunath
            </motion.h3>
            <motion.p
              className="text-base sm:text-lg text-muted-foreground leading-relaxed"
              variants={{ initial: { opacity: 0, x: -20 }, animate: { opacity: 1, x: 0 } }}
            >
              I&apos;m an AI &amp; Automation Engineer with 2+ years of experience across Python automation, Jira reporting and planning, local LLM workflows, and automotive ECU validation. At L&amp;T Technology Services, I built a Jira-to-HTML reporting and planning tool used by 6–12 testers across six products. It saves each tester around 30–60 minutes per product during every weekly reporting cycle and has been in continuous use for about a year.
            </motion.p>
            <motion.p
              className="text-base sm:text-lg text-muted-foreground leading-relaxed"
              variants={{ initial: { opacity: 0, x: -20 }, animate: { opacity: 1, x: 0 } }}
            >
              I also integrated local Ollama models and Jira MCP workflows, then delivered a FastAPI web app with authentication and session handling in Docker for local-network access. My automotive work includes ECU flashing, UDS diagnostics, stability testing, and log analysis across 100+ iterations. I bring an Electronics &amp; Communication Engineering foundation and hands-on project experience in robotics, embedded systems, and IoT.
            </motion.p>

            <div className="grid grid-cols-2 gap-6 sm:gap-8 pt-6 sm:pt-8">
              <div>
                <h4 className="font-semibold text-foreground mb-2">Location</h4>
                <p className="text-muted-foreground">Mysore, Karnataka</p>
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-2">Experience</h4>
                <p className="text-muted-foreground">2+ Years</p>
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-2">Education</h4>
                <p className="text-muted-foreground">B.E. Electronics & Communication</p>
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-2">Specialization</h4>
                <p className="text-muted-foreground">AI &amp; automation · Local LLMs · ECU validation</p>
              </div>
            </div>
          </div>
          
          <motion.div
            className="flex justify-center lg:justify-end"
            variants={{ initial: { opacity: 0, scale: 0.96 }, animate: { opacity: 1, scale: 1 } }}
          >
            <div className="relative w-full max-w-lg">
              <div
                className="relative overflow-hidden rounded-2xl border border-border bg-card shadow-2xl card-circuit-border aspect-[4/3] flex flex-col items-center justify-center px-8 py-10"
                role="region"
                aria-label="Summary of professional focus"
              >
                <div
                  className="pointer-events-none absolute inset-0 opacity-[0.06]"
                  style={{
                    backgroundImage: `linear-gradient(hsl(217 32% 40%) 1px, transparent 1px),
                      linear-gradient(90deg, hsl(217 32% 40%) 1px, transparent 1px)`,
                    backgroundSize: "24px 24px",
                  }}
                />
                <div className="absolute top-4 right-4 flex gap-1.5 rounded-lg bg-black/60 px-2.5 py-1.5 backdrop-blur-sm">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 led-status-1" />
                  <span className="h-1.5 w-1.5 rounded-full bg-portfolio-primary led-status-2" />
                  <span className="h-1.5 w-1.5 rounded-full bg-amber-400 led-status-3" />
                </div>
                <div className="relative flex flex-col items-center text-center">
                  <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-portfolio-primary/15 text-portfolio-primary ring-1 ring-portfolio-primary/25">
                    <Code className="h-8 w-8" aria-hidden />
                  </div>
                  <p className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
                    Focus areas
                  </p>
                  <p className="mt-2 max-w-[16rem] text-sm leading-relaxed text-foreground/90">
                    Python automation · Local LLM agents · Automotive ECU validation
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
