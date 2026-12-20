"use client";

import { motion } from "framer-motion";
import { Code as GithubIcon, ExternalLink, Brain, Cloud, Heart as HeartIcon } from "lucide-react";

const projects = [
  {
    title: "Production RAG Agent",
    subtitle: "AI Document Q&A Application",
    description: "A full-stack AI-powered document question-answering application with robust document parsing, semantic search, and retrieval-augmented generation. Features streaming responses with real-time source citations for enhanced reliability.",
    longDescription: "Built a production-ready RAG system that processes documents, creates embeddings, and provides accurate answers with citations. The system handles multiple document formats, implements hybrid search (semantic + keyword), and streams responses for better UX.",
    image: "🤖",
    technologies: ["Next.js", "FastAPI", "LangGraph", "Google Gemini", "PostgreSQL", "Qdrant", "TypeScript", "Python"],
    category: "AI/ML",
    highlights: [
      "Semantic search with hybrid retrieval",
      "Streaming responses with citations",
      "Multi-format document parsing",
      "Vector database integration",
    ],
    links: {
      github: "https://github.com/Rohan8698/production-rag-agent",
      demo: "#",
    },
    color: "from-purple-400 to-pink-500",
    icon: Brain,
  },
  {
    title: "Digital Aid Health Prediction",
    subtitle: "ML Health Risk Prediction System",
    description: "A Flask-based machine learning web application for real-time health risk prediction using patient vitals and lifestyle data. Trained and optimized a Random Forest classification model on 5,000+ records achieving 90% prediction accuracy.",
    longDescription: "Developed an end-to-end ML pipeline including data preprocessing, feature engineering, model training, and deployment. The system accepts patient data and provides risk assessments with confidence scores.",
    image: "🏥",
    technologies: ["Flask", "Python", "Scikit-learn", "Random Forest", "Pandas", "NumPy", "HTML/CSS", "JavaScript"],
    category: "Machine Learning",
    highlights: [
      "90% model accuracy",
      "5000+ training records",
      "Real-time predictions",
      "Feature importance analysis",
    ],
    links: {
      github: "https://github.com/Rohan8698/health-prediction",
      demo: "#",
    },
    color: "from-green-400 to-teal-500",
    icon: HeartIcon,
  },
  {
    title: "QuantumDrive",
    subtitle: "Cloud Storage Platform",
    description: "A highly scalable Google Drive-inspired cloud storage platform with secure Google OAuth authentication. Features file upload/download, real-time storage management, folder organization, and responsive design.",
    longDescription: "Built a complete cloud storage solution with Supabase backend. Includes file versioning, sharing capabilities, storage analytics, and a modern UI with drag-and-drop upload. Implements row-level security for data isolation.",
    image: "☁️",
    technologies: ["Next.js", "Tailwind CSS", "Supabase", "PostgreSQL", "Google OAuth", "TypeScript", "Row Level Security"],
    category: "Full Stack",
    highlights: [
      "Google OAuth authentication",
      "Drag & drop file upload",
      "Real-time storage management",
      "Folder & file organization",
    ],
    links: {
      github: "https://github.com/Rohan8698/quantumdrive",
      demo: "#",
    },
    color: "from-blue-400 to-cyan-500",
    icon: Cloud,
  },
];

export function Projects() {
  return (
    <section id="projects" className="py-24 lg:py-32 relative">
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
            Featured Work
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            <span className="gradient-text">Projects</span> Showcase
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Production-grade applications demonstrating expertise across AI/ML, full-stack development, and cloud architecture.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          <a
            href="https://github.com/Rohan8698"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-primary to-primary-dark text-white font-semibold rounded-xl hover:scale-105 hover:shadow-[0_0_30px_rgba(14,165,233,0.4)] transition-all duration-300"
          >
            <GithubIcon className="w-5 h-5" />
            View All Projects on GitHub
            <ExternalLink className="w-4 h-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}

function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
  return (
    <motion.div
      className="group relative glass rounded-3xl p-6 border border-border/50 hover:border-primary/50 transition-all duration-500 overflow-hidden"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: 0.2 + index * 0.1, duration: 0.5 }}
      whileHover={{ y: -10, boxShadow: "0 25px 50px -12px rgba(14,165,233,0.15)" }}
    >
      {/* Background glow */}
      <motion.div
        className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: project.color }}
      />

      {/* Category Badge */}
      <motion.div
        className="relative z-10 inline-block px-3 py-1 rounded-full text-xs font-medium mb-4"
        style={{ background: project.color, color: "white" }}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3 + index * 0.1, duration: 0.3 }}
      >
        {project.category}
      </motion.div>

      {/* Icon */}
      <motion.div
        className="relative z-10 w-14 h-14 rounded-2xl flex items-center justify-center mb-4"
        style={{ background: project.color }}
        initial={{ opacity: 0, rotate: -90, scale: 0.5 }}
        animate={{ opacity: 1, rotate: 0, scale: 1 }}
        transition={{ delay: 0.4 + index * 0.1, duration: 0.5, type: "spring" }}
      >
        <project.icon className="w-7 h-7 text-white" />
      </motion.div>

      {/* Title */}
      <motion.h3
        className="relative z-10 text-xl font-bold mb-2 group-hover:text-primary transition-colors"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.5 + index * 0.1, duration: 0.4 }}
      >
        {project.title}
      </motion.h3>

      {/* Subtitle */}
      <motion.p
        className="relative z-10 text-sm text-muted-foreground mb-4"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.55 + index * 0.1, duration: 0.4 }}
      >
        {project.subtitle}
      </motion.p>

      {/* Description */}
      <motion.p
        className="relative z-10 text-muted-foreground text-sm leading-relaxed mb-5 line-clamp-3"
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.6 + index * 0.1, duration: 0.4 }}
      >
        {project.description}
      </motion.p>

      {/* Highlights */}
      <motion.div
        className="relative z-10 space-y-2 mb-5"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.65 + index * 0.1, duration: 0.4 }}
      >
        {project.highlights.map((highlight, i) => (
          <motion.div
            key={highlight}
            className="flex items-center gap-2 text-xs text-muted-foreground group-hover:text-foreground transition-colors"
            whileHover={{ x: 3 }}
          >
            <div className="w-1.5 h-1.5 rounded-full" style={{ background: project.color.split(" ")[0] }} />
            <span>{highlight}</span>
          </motion.div>
        ))}
      </motion.div>

      {/* Technologies */}
      <motion.div
        className="relative z-10 flex flex-wrap gap-2 mb-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 + index * 0.1, duration: 0.4 }}
      >
        {project.technologies.slice(0, 6).map((tech, i) => (
          <motion.span
            key={tech}
            className="px-2 py-1 text-xs font-medium rounded bg-muted/50 border border-border/50 hover:border-primary/50 transition-all"
            whileHover={{ scale: 1.05 }}
          >
            {tech}
          </motion.span>
        ))}
        {project.technologies.length > 6 && (
          <motion.span
            className="px-2 py-1 text-xs font-medium rounded bg-muted/50 border border-border/50 text-muted-foreground"
          >
            +{project.technologies.length - 6} more
          </motion.span>
        )}
      </motion.div>

      {/* Links */}
      <motion.div
        className="relative z-10 flex items-center gap-4 pt-4 border-t border-border/50"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.75 + index * 0.1, duration: 0.4 }}
      >
        <a
          href={project.links.github}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-primary transition-colors group-hover:text-foreground"
        >
          <GithubIcon className="w-4 h-4" />
          Code
        </a>
        <a
          href={project.links.demo}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-primary transition-colors"
        >
          <ExternalLink className="w-4 h-4" />
          Demo
        </a>
      </motion.div>
    </motion.div>
  );
}

