"use client";

import { motion } from "framer-motion";
import { Code, Server, Database, Cloud, Zap, Brain, Share2, Terminal } from "lucide-react";

const skillCategories = [
  {
    category: "Languages",
    icon: Code,
    color: "from-blue-400 to-blue-600",
    skills: [
      { name: "JavaScript", level: 90 },
      { name: "TypeScript", level: 85 },
      { name: "Python", level: 90 },
      { name: "Java", level: 80 },
      { name: "SQL", level: 85 },
    ],
  },
  {
    category: "Frontend",
    icon: Code,
    color: "from-cyan-400 to-cyan-600",
    skills: [
      { name: "React.js", level: 90 },
      { name: "Next.js", level: 88 },
      { name: "HTML/CSS", level: 95 },
      { name: "Tailwind CSS", level: 90 },
      { name: "Angular", level: 70 },
    ],
  },
  {
    category: "Backend",
    icon: Server,
    color: "from-green-400 to-green-600",
    skills: [
      { name: "Node.js", level: 85 },
      { name: "Express.js", level: 82 },
      { name: "FastAPI", level: 80 },
      { name: "Flask", level: 78 },
      { name: "REST APIs", level: 90 },
    ],
  },
  {
    category: "Databases",
    icon: Database,
    color: "from-orange-400 to-orange-600",
    skills: [
      { name: "PostgreSQL", level: 85 },
      { name: "MySQL", level: 88 },
      { name: "MongoDB", level: 82 },
      { name: "Supabase", level: 80 },
      { name: "Firebase", level: 78 },
      { name: "Qdrant", level: 75 },
    ],
  },
  {
    category: "Cloud & DevOps",
    icon: Cloud,
    color: "from-purple-400 to-purple-600",
    skills: [
      { name: "Vercel", level: 90 },
      { name: "Git/GitHub", level: 92 },
      { name: "Docker", level: 70 },
      { name: "CI/CD", level: 75 },
    ],
  },
  {
    category: "AI/ML & Tools",
    icon: Brain,
    color: "from-pink-400 to-pink-600",
    skills: [
      { name: "LangGraph", level: 80 },
      { name: "Google Gemini", level: 78 },
      { name: "RAG Systems", level: 82 },
      { name: "Random Forest", level: 80 },
      { name: "Power BI", level: 75 },
      { name: "Postman", level: 88 },
    ],
  },
];

const softSkills = [
  "Problem Solving",
  "Critical Thinking",
  "Team Collaboration",
  "Communication",
  "Adaptability",
  "Time Management",
  "Continuous Learning",
  "Analytical Mindset",
];

export function Skills() {
  return (
    <section id="skills" className="py-24 lg:py-32 relative">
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
            Technical Expertise
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            My <span className="gradient-text">Skills</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A versatile toolkit built through academic projects, internships, and continuous learning.
            Proficient across the full development stack with a focus on modern technologies.
          </p>
        </motion.div>

        {/* Skill Categories */}
        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          {skillCategories.map((category, catIndex) => (
            <motion.div
              key={category.category}
              className="glass rounded-2xl p-6 border border-border/50 hover:border-primary/50 transition-all duration-300 group"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 + catIndex * 0.1, duration: 0.5 }}
              whileHover={{ y: -5 }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className={`p-3 rounded-xl bg-gradient-to-br ${category.color}`}>
                  <category.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-xl font-bold">{category.category}</h3>
              </div>
              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + catIndex * 0.1 + skillIndex * 0.05, duration: 0.4 }}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium">{skill.name}</span>
                      <span className="text-sm text-muted-foreground">{skill.level}%</span>
                    </div>
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <motion.div
                        className={`h-full rounded-full bg-gradient-to-r ${category.color}`}
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.5 + catIndex * 0.1 + skillIndex * 0.05, duration: 1, ease: "easeOut" }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Soft Skills */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          <h3 className="text-2xl font-bold mb-6 text-center">Soft Skills</h3>
          <div className="flex flex-wrap justify-center gap-3">
            {softSkills.map((skill, index) => (
              <motion.span
                key={skill}
                className="px-4 py-2 rounded-full glass border border-border/50 text-sm font-medium hover:border-primary/50 hover:bg-primary/10 transition-all duration-300 cursor-default"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 + index * 0.05, duration: 0.4 }}
                whileHover={{ scale: 1.05 }}
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </motion.div>

        {/* Tech Stack Cloud */}
        <motion.div
          className="mt-16 relative"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.7, duration: 0.6 }}
        >
          <h3 className="text-2xl font-bold mb-8 text-center">Technology Cloud</h3>
          <TechStackCloud />
        </motion.div>
      </div>
    </section>
  );
}

function TechStackCloud() {
  const technologies = [
    { name: "Next.js", color: "text-gray-400 dark:text-gray-500" },
    { name: "React", color: "text-cyan-400" },
    { name: "TypeScript", color: "text-blue-400" },
    { name: "Python", color: "text-yellow-400" },
    { name: "Node.js", color: "text-green-400" },
    { name: "PostgreSQL", color: "text-blue-600" },
    { name: "MongoDB", color: "text-green-600" },
    { name: "Tailwind CSS", color: "text-cyan-300" },
    { name: "FastAPI", color: "text-teal-400" },
    { name: "Supabase", color: "text-green-500" },
    { name: "LangGraph", color: "text-purple-400" },
    { name: "Gemini AI", color: "text-orange-400" },
    { name: "Qdrant", color: "text-red-400" },
    { name: "Docker", color: "text-blue-300" },
    { name: "Git", color: "text-orange-500" },
    { name: "Vercel", color: "text-gray-300 dark:text-gray-600" },
    { name: "Firebase", color: "text-yellow-500" },
    { name: "Express.js", color: "text-gray-500" },
    { name: "Flask", color: "text-gray-400" },
    { name: "Power BI", color: "text-yellow-600" },
  ];

  return (
    <div className="relative h-64 flex items-center justify-center overflow-hidden rounded-2xl glass border border-border/50">
      {/* Background gradient orbs */}
      <div className="absolute top-1/4 left-1/4 w-48 h-48 bg-primary/10 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-1/4 right-1/4 w-48 h-48 bg-secondary/10 rounded-full blur-3xl animate-float" style={{ animationDelay: "2s" }} />

      <div className="relative z-10 flex flex-wrap justify-center items-center gap-3 max-w-5xl px-4">
        {technologies.map((tech, index) => (
          <motion.span
            key={tech.name}
            className={`px-4 py-2 rounded-full glass border border-border/50 font-medium transition-all duration-300 cursor-default ${tech.color}`}
            style={{ fontSize: `clamp(0.8rem, 1.5vw, 1.1rem)` }}
            initial={{ opacity: 0, scale: 0.5, rotate: -180 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.03, duration: 3, repeat: Infinity, ease: "easeInOut" }}
            whileHover={{ scale: 1.15, y: -3, boxShadow: "0 10px 30px -10px rgba(14,165,233,0.5)" }}
            animate={{ y: [0, -2, 0], opacity: 1, scale: 1, rotate: 0 }}
          >
            {tech.name}
          </motion.span>
        ))}
      </div>
    </div>
  );
}