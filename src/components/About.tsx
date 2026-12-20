"use client";

import { motion } from "framer-motion";
import { Award, Briefcase, GraduationCap, Heart as HeartIcon, Zap, Target, Code, Brain, Database } from "lucide-react";

const stats = [
  { value: "3+", label: "Major Projects", icon: Briefcase, color: "from-blue-400 to-blue-600" },
  { value: "8.02", label: "CGPA", icon: Award, color: "from-green-400 to-green-600" },
  { value: "5K+", label: "Records Processed", icon: Target, color: "from-orange-400 to-orange-600" },
  { value: "25K+", label: "Trailhead Points", icon: GraduationCap, color: "from-purple-400 to-purple-600" },
];

const highlights = [
  {
    icon: Code,
    title: "Full Stack Development",
    description: "Building end-to-end web applications with modern frameworks like Next.js, React, and Node.js",
    color: "from-blue-400 to-blue-600",
  },
  {
    icon: Brain,
    title: "AI/ML & Data Science",
    description: "Developing intelligent systems with RAG pipelines, LLMs, and machine learning models",
    color: "from-green-400 to-green-600",
  },
  {
    icon: Database,
    title: "Database & Cloud",
    description: "Designing scalable data architectures with PostgreSQL, MongoDB, and cloud platforms",
    color: "from-orange-400 to-orange-600",
  },
  {
    icon: HeartIcon,
    title: "Problem Solving",
    description: "Analytical approach to complex challenges with focus on clean, maintainable code",
    color: "from-purple-400 to-purple-600",
  },
];

const journey = [
  { year: "2020", title: "Secondary School", desc: "Sri Chaitanya Techno School - CGPA: 10.0", icon: GraduationCap },
  { year: "2022", title: "Intermediate", desc: "Narayana Jr. College - 91.6%", icon: Award },
  { year: "2022-26", title: "B.Tech CSE", desc: "Malla Reddy University - CGPA: 8.02", icon: GraduationCap },
  { year: "2025", title: "Full Stack Intern", desc: "Labmentix Pvt. Ltd. - Aug to Nov 2025", icon: Briefcase },
];

const values = [
  { icon: Target, title: "Continuous Learning", desc: "Always exploring new technologies and methodologies to stay at the forefront of innovation" },
  { icon: HeartIcon, title: "Clean Code Advocate", desc: "Writing maintainable, scalable code with proper testing and documentation practices" },
  { icon: Zap, title: "Impact Driven", desc: "Focused on building solutions that solve real problems and create measurable value" },
];

export function About() {
  return (
    <section id="about" className="py-24 lg:py-32 bg-muted/30 relative">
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
            Get to Know Me
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            About <span className="gradient-text"> Me</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Computer Science graduate passionate about building scalable technology solutions
            that bridge the gap between complex data and actionable insights.
          </p>
        </motion.div>

        {/* Stats */}
        <motion.div
          className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              className="glass rounded-2xl p-6 border border-border/50 hover:border-primary/50 transition-all duration-300 group"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 + index * 0.1, duration: 0.5 }}
              whileHover={{ y: -5, scale: 1.02 }}
            >
              <div className="flex items-center gap-4">
                <div className={`p-3 rounded-xl bg-gradient-to-br ${stat.color}`}>
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-3xl font-bold gradient-text">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left - Bio */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="glass rounded-3xl p-8 border border-border/50 h-full">
              <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                  <Code className="w-5 h-5 text-white" />
                </div>
                My Journey
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-6">
                I'm a Computer Science graduate (B.Tech 2026) from Malla Reddy University with a strong
                foundation in software development, data analytics, and emerging technologies. My academic
                journey has been complemented by hands-on experience through internships and personal projects.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-6">
                During my internship at Labmentix Pvt. Ltd., I gained practical experience in full-stack
                development, API testing, and database management. I've also built several significant projects
                including a Production RAG Agent, a Health Prediction System, and a Cloud Storage Platform.
              </p>
              <div className="space-y-4">
                {journey.map((item, index) => (
                  <motion.div
                    key={item.year}
                    className="flex items-start gap-4 p-4 rounded-xl bg-muted/50 hover:bg-muted transition-colors"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1, duration: 0.4 }}
                  >
                    <div className={`flex-shrink-0 p-3 rounded-xl bg-gradient-to-br ${index % 2 === 0 ? "from-primary to-primary-dark" : "from-secondary to-accent"}`}>
                      <item.icon className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-primary">{item.year}</p>
                      <p className="font-semibold">{item.title}</p>
                      <p className="text-sm text-muted-foreground">{item.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right - Highlights */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-secondary to-accent flex items-center justify-center">
                <Zap className="w-5 h-5 text-white" />
              </div>
              Core Strengths
            </h3>
            <div className="space-y-4">
              {highlights.map((highlight, index) => (
                <motion.div
                  key={highlight.title}
                  className="glass rounded-2xl p-6 border border-border/50 hover:border-primary/50 transition-all duration-300 group"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.4 }}
                  whileHover={{ x: 5 }}
                >
                  <div className="flex items-start gap-4">
                    <div className={`flex-shrink-0 p-3 rounded-xl bg-gradient-to-br ${highlight.color}`}>
                      <highlight.icon className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-lg mb-1">{highlight.title}</h4>
                      <p className="text-muted-foreground">{highlight.description}</p>
                    </div>
                    <motion.div
                      className="w-2 h-2 rounded-full bg-primary/50 group-hover:w-8 group-hover:bg-primary transition-all duration-300"
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Values */}
        <motion.div
          className="mt-16 grid md:grid-cols-3 gap-6"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          {values.map((item, index) => (
            <motion.div
              key={item.title}
              className="glass rounded-2xl p-6 border border-border/50 text-center hover:border-primary/50 transition-all duration-300"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 + index * 0.1, duration: 0.5 }}
            >
              <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                <item.icon className="w-7 h-7 gradient-text" />
              </div>
              <h4 className="font-semibold text-lg mb-2">{item.title}</h4>
              <p className="text-muted-foreground text-sm">{item.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}