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
              Electronics Engineering graduate with a strong pull toward both hardware and software. 
              At L&T Technology Services I work on the BMW infotainment project — testing and validating automotive systems — and on the side I build internal tools that use AI and LLMs (Ollama) to cut team friction: for example, turning Jira data into clear HTML reports for test runs and defects. 
              I like finding small problems and solving them with code until the whole team depends on it.
            </motion.p>
            <motion.p
              className="text-base sm:text-lg text-muted-foreground leading-relaxed"
              variants={{ initial: { opacity: 0, x: -20 }, animate: { opacity: 1, x: 0 } }}
            >
              My curiosity is in hardware you can touch: autonomous delivery robots, smart hand gloves for paralyzed users, STM32, CAN, and the like. 
              I aim to join a product company that designs and builds hardware end-to-end — from PCB and firmware to the final product — not only testing it, but owning it.
            </motion.p>

            <div className="grid grid-cols-2 gap-6 sm:gap-8 pt-6 sm:pt-8">
              <div>
                <h4 className="font-semibold text-foreground mb-2">Location</h4>
                <p className="text-muted-foreground">Mysore, Karnataka</p>
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-2">Experience</h4>
                <p className="text-muted-foreground">1.5+ Years</p>
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-2">Education</h4>
                <p className="text-muted-foreground">B.E. Electronics & Communication</p>
              </div>
              <div>
                <h4 className="font-semibold text-foreground mb-2">Specialization</h4>
                <p className="text-muted-foreground">Embedded Systems, Robotics, Automotive Systems, AI and LLMs, Process Automation</p>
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
                    Embedded systems · AI and LLMs · Automotive · Tools & automation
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
