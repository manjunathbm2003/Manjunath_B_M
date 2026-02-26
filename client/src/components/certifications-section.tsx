import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Award, Calendar, ExternalLink } from "lucide-react";

interface Certification {
  title: string;
  issuer: string;
  date: string;
  description?: string;
  link?: string;
}

export default function CertificationsSection() {
  const certifications: Certification[] = [
    {
      title: "Functional Safety and ISO 26262",
      issuer: "Udemy",
      date: "January 2025",
      description: "Comprehensive understanding of automotive functional safety standards and ISO 26262 compliance requirements"
    },
    {
      title: "IoT Foundations: Operating Systems Fundamentals",
      issuer: "LinkedIn Learning",
      date: "February 2024",
      description: "Foundation knowledge in IoT systems and operating system fundamentals for embedded applications"
    },
    {
      title: "Learning FPGA Development",
      issuer: "LinkedIn Learning", 
      date: "September 2023",
      description: "Practical skills in FPGA development and digital system design using hardware description languages"
    }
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
  const cardItem = { hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0 } };

  return (
    <section id="certifications" className="py-16 sm:py-20 bg-background" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-10 sm:mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-4">Certifications</h2>
          <motion.div
            className="w-24 h-1 bg-portfolio-primary mx-auto rounded-full section-title-underline"
            initial={{ scaleX: 0 }}
            animate={isInView ? { scaleX: 1 } : {}}
            transition={{ duration: 0.5 }}
            style={{ transformOrigin: "center" }}
          />
          <p className="text-xl text-muted-foreground mt-6 max-w-3xl mx-auto">
            Continuous learning and professional development in emerging technologies
          </p>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={container}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {certifications.map((cert, index) => (
            <motion.div
              key={index}
              variants={cardItem}
              className="bg-card rounded-2xl p-5 sm:p-6 hover-lift shadow-sm border border-border card-circuit-border group"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 bg-portfolio-primary/20 rounded-xl flex items-center justify-center group-hover:bg-portfolio-primary/30 transition-colors duration-300">
                  <Award className="h-6 w-6 text-portfolio-primary" />
                </div>
                {cert.link && (
                  <ExternalLink className="h-4 w-4 text-muted-foreground group-hover:text-portfolio-primary transition-colors duration-300" />
                )}
              </div>

              <h3 className="text-xl font-bold text-foreground mb-2 leading-tight">
                {cert.title}
              </h3>
              
              <div className="flex items-center gap-2 text-muted-foreground mb-3">
                <span className="font-medium">{cert.issuer}</span>
                <span>•</span>
                <div className="flex items-center gap-1">
                  <Calendar className="h-3 w-3" />
                  <span className="text-sm">{cert.date}</span>
                </div>
              </div>

              {cert.description && (
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {cert.description}
                </p>
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}