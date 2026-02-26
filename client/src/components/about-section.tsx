import { Code } from "lucide-react";

export default function AboutSection() {
  return (
    <section id="about" className="py-20 bg-muted/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">About Me</h2>
          <div className="w-24 h-1 bg-portfolio-primary mx-auto rounded-full"></div>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h3 className="text-3xl font-semibold text-foreground mb-6">Hello! I'm Manjunath</h3>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Electronics Engineering graduate with a strong pull toward both hardware and software. 
              At L&T Technology Services I work on the BMW infotainment project — testing and validating automotive systems — and on the side I build internal tools that use AI and LLMs (Ollama) to cut team friction: for example, turning Jira data into clear HTML reports for test runs and defects. 
              I like finding small problems and solving them with code until the whole team depends on it.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              My curiosity is in hardware you can touch: autonomous delivery robots, smart hand gloves for paralyzed users, STM32, CAN, and the like. 
              I aim to join a product company that designs and builds hardware end-to-end — from PCB and firmware to the final product — not only testing it, but owning it.
            </p>
            
            <div className="grid grid-cols-2 gap-8 pt-8">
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
          
          <div className="flex justify-center">
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1555664424-778a1e5e1b48?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400" 
                alt="Arduino microcontroller with code on screen showing embedded programming development"
                className="rounded-2xl shadow-2xl w-full max-w-lg" 
              />
              <div className="absolute -bottom-6 -right-6 bg-portfolio-primary text-primary-foreground p-4 rounded-xl shadow-lg">
                <Code className="h-8 w-8" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
