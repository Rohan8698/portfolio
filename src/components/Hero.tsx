"use client";

import { motion } from "framer-motion";
import { ArrowRight, Code, Share2, Mail, Brain, Database, Cloud } from "lucide-react";
import Link from "next/link";

export function Hero() {
  const roles = [
    "Full Stack Developer",
    "AI/ML Enthusiast",
    "Data Analytics Specialist",
    "Cloud Solutions Builder",
  ];

  const techStack = [
    { name: "React/Next.js", icon: Code, color: "from-blue-400 to-blue-600" },
    { name: "Python/AI", icon: Brain, color: "from-green-400 to-green-600" },
    { name: "Databases", icon: Database, color: "from-orange-400 to-orange-600" },
    { name: "Cloud", icon: Cloud, color: "from-purple-400 to-purple-600" },
  ];

  const socialLinks = [
    { href: "https://github.com/Rohan8698", icon: Code, label: "GitHub" },
    { href: "https://linkedin.com/in/Rohan-Bachu", icon: Share2, label: "LinkedIn" },
    { href: "mailto:rohanbachu967@gmail.com", icon: Mail, label: "Email" },
  ];

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16 lg:pt-20">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-grid-pattern" />
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5" />

      {/* Floating Orbs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-float" style={{ animationDelay: "0s" }} />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/20 rounded-full blur-3xl animate-float" style={{ animationDelay: "2s" }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-accent/10 rounded-full blur-3xl animate-float" style={{ animationDelay: "4s" }} />

      {/* Orbiting Elements */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[240px] h-[240px]">
        <motion.div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-8 bg-primary/30 rounded-full blur-md"
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute top-1/2 -translate-y-1/2 right-0 w-6 h-6 bg-secondary/30 rounded-full blur-md"
          animate={{ rotate: -360 }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-7 h-7 bg-accent/30 rounded-full blur-md"
          animate={{ rotate: 360 }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            {/* Badge */}
            <motion.div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-primary/30 mb-6"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              <motion.div
                className="w-2 h-2 bg-primary rounded-full"
                animate={{ scale: [1, 1.5, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              />
              <span className="text-sm font-medium text-primary">Computer Science Graduate • B.Tech 2026</span>
            </motion.div>

            {/* Name */}
            <motion.h1
              className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              <span className="text-foreground">Hi, I'm </span>
              <br />
              <span className="gradient-text">Rohan Bachu</span>
            </motion.h1>

            {/* Typing Animation Role */}
            <motion.div
              className="mb-8 min-h-[60px]"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
            >
              <TypedRoles roles={roles} />
            </motion.div>

            {/* Description */}
            <motion.p
              className="text-lg sm:text-xl text-muted-foreground max-w-xl mb-10 leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.6 }}
            >
              Computer Science graduate with hands-on experience in full-stack development,
              AI/ML applications, and data analytics. Passionate about building scalable
              technology solutions that drive real-world impact.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              className="flex flex-col sm:flex-row gap-4 mb-12"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.6 }}
            >
              <Link
                href="#projects"
                className="group relative px-8 py-4 bg-gradient-to-r from-primary to-primary-dark text-white font-semibold rounded-xl overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(14,165,233,0.4)]"
              >
                <span className="relative z-10 flex items-center gap-2">
                  View Projects
                  <motion.div
                    className="w-5 h-5 flex items-center justify-center bg-white/20 rounded-full group-hover:translate-x-1 transition-transform"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </motion.div>
                </span>
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-primary-dark to-secondary opacity-0 group-hover:opacity-100 transition-opacity"
                />
              </Link>
              <Link
                href="#contact"
                className="group relative px-8 py-4 border-2 border-border text-foreground font-semibold rounded-xl transition-all duration-300 hover:border-primary hover:text-primary hover:bg-primary/5 hover:scale-105"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Get In Touch
                  <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
            </motion.div>

            {/* Tech Stack Preview */}
            <motion.div
              className="flex flex-wrap gap-3"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1, duration: 0.6 }}
            >
              {techStack.map((tech, index) => (
                <motion.div
                  key={tech.name}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg glass border border-border/50 hover:border-primary/50 transition-all duration-300 cursor-default"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.1 + index * 0.1, duration: 0.4 }}
                  whileHover={{ scale: 1.05 }}
                >
                  <div className={`p-2 rounded-lg bg-gradient-to-br ${tech.color}`}>
                    <tech.icon className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-sm font-medium">{tech.name}</span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Side - Visual */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.8, ease: "easeOut" }}
          >
            <div className="relative">
              {/* Main Card */}
              <motion.div
                className="relative glass rounded-3xl p-8 border border-border/50 shadow-2xl"
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              >
                <div className="aspect-square bg-gradient-to-br from-primary/10 via-transparent to-secondary/10 rounded-2xl flex items-center justify-center relative overflow-hidden">
                  {/* Code Animation */}
                  <div className="text-left w-full max-w-md px-6 py-8 font-mono text-sm leading-relaxed text-primary relative z-10">
                    <div className="flex items-center gap-2 mb-6">
                      <div className="w-3 h-3 rounded-full bg-red-500" />
                      <div className="w-3 h-3 rounded-full bg-yellow-500" />
                      <div className="w-3 h-3 rounded-full bg-green-500" />
                    </div>
                    <pre className="whitespace-pre-wrap">
{`const developer = {
  name: "Rohan Bachu",
  role: "Full Stack Developer",
  stack: [
    "Next.js", "React", "TypeScript",
    "Python", "FastAPI", "Node.js",
    "PostgreSQL", "MongoDB", "Supabase"
  ],
  interests: [
    "AI/ML", "RAG Systems",
    "Cloud Architecture",
    "Data Analytics"
  ],
  build: () => "Impactful Solutions"
};`}
                    </pre>
                  </div>

                  {/* Floating particles */}
                  <motion.div
                    className="absolute inset-0 overflow-hidden"
                    animate={{
                      backgroundPosition: ["0% 0%", "100% 100%", "0% 0%"]
                    }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    style={{
                      backgroundImage: `
                        radial-gradient(circle at 20% 20%, rgba(14,165,233,0.3) 1px, transparent 1px),
                        radial-gradient(circle at 80% 80%, rgba(139,92,246,0.3) 1px, transparent 1px),
                        radial-gradient(circle at 40% 60%, rgba(244,63,94,0.3) 1px, transparent 1px)
                      `,
                      backgroundSize: '200% 200%'
                    }}
                  />
                </div>
              </motion.div>

              {/* Floating Stat Cards */}
              <motion.div
                className="absolute -top-4 -right-4 w-56 glass rounded-2xl p-4 border border-border/50 shadow-xl"
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              >
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-xl bg-gradient-to-br from-primary to-primary-dark">
                    <Code className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold gradient-text">3+</p>
                    <p className="text-xs text-muted-foreground">Major Projects</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                className="absolute bottom-4 -left-6 w-60 glass rounded-2xl p-4 border border-border/50 shadow-xl"
                animate={{ y: [0, 5, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
              >
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-xl bg-gradient-to-br from-secondary to-accent">
                    <Brain className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold gradient-text">90%+</p>
                    <p className="text-xs text-muted-foreground">Model Accuracy</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                className="absolute top-1/2 -right-10 w-48 glass rounded-2xl p-4 border border-border/50 shadow-xl"
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
              >
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-xl bg-gradient-to-br from-green-500 to-teal-500">
                    <Cloud className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold gradient-text">2+</p>
                    <p className="text-xs text-muted-foreground">Cloud Apps</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Social Links */}
        <motion.div
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex items-center gap-6"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3, duration: 0.6 }}
        >
          {socialLinks.map((social, index) => (
            <motion.a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative p-3 rounded-xl glass border border-border/50 hover:border-primary/50 hover:bg-primary/10 transition-all duration-300"
              whileHover={{ scale: 1.1, y: -3 }}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.3 + index * 0.1, duration: 0.4 }}
              aria-label={social.label}
            >
              <social.icon className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
              <motion.div
                className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[2px] bg-primary group-hover:w-full transition-all duration-300"
              />
            </motion.a>
          ))}
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
        >
          <span className="text-xs font-medium tracking-widest uppercase">Scroll</span>
          <motion.div
            className="w-[30px] h-[50px] border-2 border-border rounded-full relative"
          >
            <motion.div
              className="absolute top-4 left-1/2 -translate-x-1/2 w-2.5 h-2.5 bg-primary rounded-full"
              animate={{ y: [0, 20, 0], opacity: [1, 0.3, 1] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function TypedRoles({ roles }: { roles: string[] }) {
  return (
    <div className="h-12 flex items-center">
      <span className="text-xl sm:text-2xl font-medium text-muted-foreground mr-3">
        I build
      </span>
      <div className="relative h-12 overflow-hidden">
        <motion.div
          className="absolute left-0 top-0 h-12 flex items-center"
          animate={{ y: roles.map((_, i) => -i * 60) }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
        >
          {roles.map((role, index) => (
            <motion.div
              key={role}
              className="h-12 flex items-center px-3 py-2"
            >
              <span className="gradient-text font-semibold">{role}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}