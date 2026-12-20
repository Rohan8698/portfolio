"use client";

import { motion } from "framer-motion";
import { Briefcase, Building, CheckCircle, ArrowRight, Code, Database, Cloud, Brain, TestTube, Globe, Award, Calendar, MapPin } from "lucide-react";

const experiences = [
  {
    role: "Full Stack Web Development Intern",
    company: "Labmentix Pvt. Ltd.",
    period: "Aug 2025 – Nov 2025",
    location: "Remote",
    description: "Worked on full-stack web applications, performing testing, debugging, and API integrations across multiple projects.",
    achievements: [
      "Performed application testing and debugging to identify and resolve functional issues across web applications",
      "Tested application functionality and REST API integrations to verify expected behavior",
      "Worked with MySQL and MongoDB databases to validate data storage, retrieval, and consistency",
      "Participated in SDLC activities including development, testing, troubleshooting, and application improvements",
    ],
    technologies: ["React", "Node.js", "Express", "MySQL", "MongoDB", "REST APIs", "Git", "Postman"],
    color: "from-blue-400 to-blue-600",
    icon: Building,
  },
  {
    role: "Full Stack Developer (Projects)",
    company: "Personal Projects",
    period: "2023 – Present",
    location: "Independent",
    description: "Built multiple production-grade applications showcasing full-stack development, AI/ML integration, and cloud architecture.",
    achievements: [
      "Developed Production RAG Agent: Full-stack AI Q&A app with Next.js, FastAPI, LangGraph, Google Gemini, PostgreSQL & Qdrant",
      "Built Digital Aid Health Prediction System: Flask ML web app with Random Forest achieving 90% accuracy on 5000+ records",
      "Architected QuantumDrive: Google Drive-inspired cloud storage with Next.js, Tailwind CSS, Supabase & Google OAuth",
    ],
    technologies: ["Next.js", "FastAPI", "LangGraph", "Gemini AI", "PostgreSQL", "Qdrant", "Flask", "Supabase", "Tailwind CSS", "Google OAuth"],
    color: "from-purple-400 to-purple-600",
    icon: Code,
  },
];

const certifications = [
  { name: "Generative AI Applications", issuer: "IBM (Coursera)", icon: Brain },
  { name: "Programming Fundamentals", issuer: "Duke University (Coursera)", icon: Award },
  { name: "Python Programming Essentials", issuer: "Rice University (Coursera)", icon: Award },
  { name: "Introduction to Python", issuer: "University of Pennsylvania (Coursera)", icon: Award },
  { name: "Web Development Intern", issuer: "Labmentix Pvt. Ltd.", icon: Briefcase },
  { name: "5-Day AI Agents: Intensive Vibe Coding", issuer: "Kaggle", icon: Brain },
  { name: "Salesforce Trailhead Mountaineer", issuer: "Salesforce (32 badges, 25,700+ pts)", icon: Cloud },
];


export function Experience() {
  return (
    <section id="experience" className="py-24 lg:py-32 bg-muted/30 relative">
      <div className="absolute inset-0 bg-grid-pattern opacity-50" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Professional Journey
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="gradient-text">Experience</span> & Certifications
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Real-world experience through internships and hands-on project development.
          </p>
        </motion.div>

        {/* Experience Timeline */}
        <motion.div
          className="relative mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          {/* Timeline Line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary to-secondary" />

          {experiences.map((exp, index) => (
            <motion.div
              key={exp.role}
              className="relative pl-20 pb-12 last:pb-0"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 + index * 0.2, duration: 0.5 }}
            >
              {/* Timeline Dot */}
              <div className="absolute left-0 top-1 w-16 h-16 flex items-center justify-center">
                <motion.div
                  className="relative z-10 w-4 h-4 rounded-full bg-gradient-to-br"
                  style={{ background: exp.color }}
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    scale: { delay: 0.3 + index * 0.2, type: "spring", stiffness: 200 },
                    boxShadow: { duration: 2, repeat: Infinity, ease: "easeInOut" },
                  }}
                  animate={{ boxShadow: ["0 0 0 0 rgba(14,165,233,0.4)", "0 0 0 10px rgba(14,165,233,0)", "0 0 0 0 rgba(14,165,233,0.4)"] }}
                />
                <div className="absolute w-3 h-3 rounded-full bg-gradient-to-br opacity-30 blur-md" style={{ background: exp.color }} />
              </div>

              {/* Experience Card */}
              <div className="glass rounded-2xl p-6 border border-border/50 hover:border-primary/50 transition-all duration-300 group">
                <div className="flex items-start gap-4">
                  <div className={`flex-shrink-0 p-3 rounded-xl bg-gradient-to-br ${exp.color}`}>
                    <exp.icon className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-xl font-bold">{exp.role}</h3>
                      <span className="px-2 py-1 text-xs bg-primary/10 text-primary rounded-full font-medium">{exp.company}</span>
                    </div>
                    <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-3">
                      <span className="flex items-center gap-1"><Calendar className="w-4 h-4" />{exp.period}</span>
                      <span className="flex items-center gap-1"><MapPin className="w-4 h-4" />{exp.location}</span>
                    </div>
                    <p className="text-muted-foreground mb-4">{exp.description}</p>

                    {/* Achievements */}
                    <div className="space-y-2 mb-4">
                      {exp.achievements.map((achievement, i) => (
                        <motion.div
                          key={i}
                          className="flex items-start gap-3 text-sm text-muted-foreground group-hover:text-foreground transition-colors"
                          initial={{ opacity: 0, x: -10 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.4 + index * 0.2 + i * 0.05, duration: 0.3 }}
                        >
                          <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                          <span>{achievement}</span>
                        </motion.div>
                      ))}
                    </div>

                    {/* Technologies */}
                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech, i) => (
                        <motion.span
                          key={tech}
                          className="px-3 py-1 text-xs font-medium rounded-full bg-muted/50 border border-border/50 hover:border-primary/50 hover:bg-primary/10 transition-all"
                          initial={{ opacity: 0, scale: 0.8 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true }}
                          transition={{ delay: 0.5 + index * 0.2 + i * 0.03, duration: 0.3 }}
                        >
                          {tech}
                        </motion.span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          <h3 className="text-2xl font-bold mb-8 text-center flex items-center justify-center gap-3">
            <Award className="w-6 h-6 gradient-text" />
            Certifications & Achievements
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {certifications.map((cert, index) => (
              <motion.div
                key={cert.name}
                className="glass rounded-xl p-5 border border-border/50 hover:border-primary/50 transition-all duration-300 group flex items-start gap-4"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 + index * 0.05, duration: 0.4 }}
                whileHover={{ x: 5 }}
              >
                <div className="flex-shrink-0 p-3 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20">
                  <cert.icon className="w-5 h-5 gradient-text" />
                </div>
                <div>
                  <p className="font-semibold text-sm">{cert.name}</p>
                  <p className="text-xs text-muted-foreground">{cert.issuer}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

