import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

interface Skill {
  name: string;
  level: number;
}

interface Technology {
  name: string;
  icon: string;
}

export default function SkillsSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  const technicalSkills: Skill[] = [
    { name: "Embedded C Programming", level: 90 },
    { name: "Python", level: 85 },
    { name: "Microcontrollers (Arduino/ESP32/STM32)", level: 95 },
    { name: "Communication Protocols (SPI/I2C/UART/CAN)", level: 88 },
    { name: "Automotive Systems & ECU Development", level: 80 },
  ];

  const technologies: Technology[] = [
    { name: "Arduino", icon: "🔧" },
    { name: "ESP32", icon: "📡" },
    { name: "Python", icon: "🐍" },
    { name: "Raspberry Pi", icon: "🍓" },
    { name: "STM32", icon: "💾" },
    { name: "ROS/RTOS", icon: "🤖" },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.5, rootMargin: "0px 0px -100px 0px" }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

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
            I work with a diverse set of technologies to bring ideas to life
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={headerInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h3 className="text-2xl font-semibold text-foreground mb-8">Technical Skills</h3>
            <motion.div
              className="space-y-6"
              variants={container}
              initial="hidden"
              animate={headerInView ? "visible" : "hidden"}
            >
              {technicalSkills.map((skill, index) => (
                <motion.div key={index} variants={item}>
                  <div className="flex justify-between mb-2">
                    <span className="font-medium text-foreground">{skill.name}</span>
                    <span className="text-muted-foreground">{skill.level}%</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-3">
                    <div
                      className="skill-bar bg-portfolio-primary h-3 rounded-full"
                      style={{
                        width: isVisible ? `${skill.level}%` : "0%",
                      }}
                    />
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={headerInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h3 className="text-2xl font-semibold text-foreground mb-8">Technologies</h3>
            <motion.div
              className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-6"
              variants={container}
              initial="hidden"
              animate={headerInView ? "visible" : "hidden"}
            >
              {technologies.map((tech, index) => (
                <motion.div
                  key={index}
                  variants={item}
                  className="text-center group hover-lift bg-card border border-border p-4 sm:p-6 rounded-xl card-circuit-border min-h-[100px] sm:min-h-0 flex flex-col items-center justify-center"
                >
                  <div className="w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-2 sm:mb-4 bg-muted rounded-xl flex items-center justify-center group-hover:bg-portfolio-primary/20 transition-colors duration-300 flex-shrink-0">
                    <span className="text-2xl sm:text-3xl">{tech.icon}</span>
                  </div>
                  <h4 className="font-semibold text-foreground text-sm sm:text-base">{tech.name}</h4>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
