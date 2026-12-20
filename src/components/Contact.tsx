"use client";

import { motion } from "framer-motion";
import { Mail, MapPin, Send, Share2 as LinkedinIcon, Code as GithubIcon } from "lucide-react";
import { useState } from "react";

export function Contact() {
  const [formStatus, setFormStatus] = useState<"idle" | "submitting" | "success">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus("submitting");
    // Simulate form submission
    setTimeout(() => setFormStatus("success"), 1500);
  };

  return (
    <section id="contact" className="py-24 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl font-bold mb-4">Let's <span className="gradient-text">Connect</span></h2>
          <p className="text-lg text-muted-foreground">Feel free to reach out for collaborations or opportunities.</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <a href="mailto:rohanbachu967@gmail.com" className="flex items-center gap-4 text-muted-foreground hover:text-primary transition-colors">
              <Mail className="w-6 h-6 text-primary" />
              <span>rohanbachu967@gmail.com</span>
            </a>
            <div className="flex items-center gap-4 text-muted-foreground">
              <MapPin className="w-6 h-6 text-primary" />
              <span>Hyderabad, India</span>
            </div>
            <div className="flex gap-4 pt-4">
              <a href="#" className="p-3 rounded-full bg-muted hover:text-primary transition-colors"><LinkedinIcon className="w-6 h-6" /></a>
              <a href="https://github.com/Rohan8698" className="p-3 rounded-full bg-muted hover:text-primary transition-colors"><GithubIcon className="w-6 h-6" /></a>
            </div>
          </motion.div>

          <motion.form
            onSubmit={handleSubmit}
            className="glass rounded-3xl p-8 border border-border/50 space-y-4"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <input type="text" placeholder="Your Name" className="w-full bg-background/50 rounded-xl p-3 border border-border focus:border-primary outline-none transition-all" required />
            <input type="email" placeholder="Your Email" className="w-full bg-background/50 rounded-xl p-3 border border-border focus:border-primary outline-none transition-all" required />
            <textarea placeholder="Your Message" rows={4} className="w-full bg-background/50 rounded-xl p-3 border border-border focus:border-primary outline-none transition-all" required />
            <button
              type="submit"
              disabled={formStatus !== "idle"}
              className="w-full py-3 bg-primary text-white rounded-xl font-semibold hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
            >
              {formStatus === "submitting" ? "Sending..." : formStatus === "success" ? "Message Sent!" : <><Send className="w-4 h-4" /> Send Message</>}
            </button>
          </motion.form>
        </div>
      </div>
    </section>
  );
}