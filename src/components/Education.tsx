"use client";

import { motion } from "framer-motion";
import { GraduationCap, Calendar, MapPin } from "lucide-react";

const education = [
  {
    degree: "B.Tech in Computer Science",
    institution: "Malla Reddy University",
    period: "2022 - 2026",
    cgpa: "8.02",
    details: "Focusing on Full Stack Development, AI/ML, and Data Analytics.",
  },
];

const certifications = [
  {
    title: "AI Agent Development",
    issuer: "Duke University",
  },
  {
    title: "Data Analysis",
    issuer: "Rice University",
  },
  {
    title: "Machine Learning Foundations",
    issuer: "University of Pennsylvania",
  },
];

export function Education() {
  return (
    <section id="education" className="py-24 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl font-bold mb-4">Education & <span className="gradient-text">Certifications</span></h2>
        </motion.div>

        <div className="space-y-12">
          <motion.div
            className="glass rounded-3xl p-8 border border-border/50"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="p-4 rounded-2xl bg-primary/10 text-primary">
                <GraduationCap className="w-8 h-8" />
              </div>
              <div>
                <h3 className="text-2xl font-bold">{education[0].degree}</h3>
                <p className="text-muted-foreground">{education[0].institution}</p>
              </div>
            </div>
            <div className="flex items-center gap-6 text-sm text-muted-foreground mb-4">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                {education[0].period}
              </div>
              <div className="font-bold text-primary">CGPA: {education[0].cgpa}</div>
            </div>
            <p className="text-muted-foreground">{education[0].details}</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {certifications.map((cert, index) => (
              <motion.div
                key={cert.title}
                className="glass rounded-2xl p-6 border border-border/50"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + index * 0.1, duration: 0.5 }}
              >
                <h4 className="font-bold mb-2">{cert.title}</h4>
                <p className="text-sm text-muted-foreground">{cert.issuer}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}