"use client";

import { Container } from "@/components/ui/container";
import { motion } from "framer-motion";
import { Terminal } from "lucide-react";
import { TerminalLogs } from "@/components/terminal-logs";
import { useState, useEffect } from "react";

const ROLES = ["Cloud Engineer", "DevOps Engineer", "MLOps Engineer"];

export function HeroSection() {
  const [text, setText] = useState("");
  const [roleIndex, setRoleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentRole = ROLES[roleIndex];
    const typingSpeed = isDeleting ? 40 : 100;

    const timeout = setTimeout(() => {
      if (!isDeleting && text === currentRole) {
        // Pause at the end before starting to delete
        setTimeout(() => setIsDeleting(true), 2000);
      } else if (isDeleting && text === "") {
        // Move to the next word
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % ROLES.length);
      } else {
        // Add or remove one character
        setText(currentRole.substring(0, isDeleting ? text.length - 1 : text.length + 1));
      }
    }, typingSpeed);

    return () => clearTimeout(timeout);
  }, [text, isDeleting, roleIndex]);

  return (
    <section className="relative pt-32 pb-16 md:pt-48 md:pb-32 overflow-hidden bg-background">
      <Container className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
              className="text-5xl md:text-7xl lg:text-[5.5rem] font-bold tracking-tight mb-5 leading-[1.1] text-foreground"
            >
              Jerome Philip John
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
              className="text-2xl md:text-4xl font-mono font-bold mb-8 flex items-center h-12"
            >
              <span className="text-muted-foreground/50 mr-4 font-light">&gt;</span>
              <div className="relative inline-flex min-h-[40px]">
                 <span className="text-primary inline-block drop-shadow-sm">
                    {text}
                 </span>
              </div>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-lg md:text-xl text-foreground/70 mb-10 max-w-xl"
            >
              Building reliable CI/CD pipelines, reproducible containerized architectures, and applied MLOps systems for production scale.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut", delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto lg:justify-start"
            >
              <a href="/FinalGeneralCV2.pdf" download="Jerome_Philip_John_CV.pdf" className="w-full sm:w-auto px-8 py-3.5 bg-primary text-primary-foreground rounded-lg font-bold hover:bg-primary-light hover:-translate-y-1 transition-all duration-300 text-center shadow-[0_0_15px_rgba(249,115,22,0.4)]">
                Download CV
              </a>
              <a href="#contact" className="w-full sm:w-auto px-8 py-3.5 flex items-center justify-center gap-2 bg-surface border border-border text-foreground hover:bg-surface/80 hover:-translate-y-1 transition-all duration-300 rounded-lg font-medium shadow-sm">
                <Terminal className="w-4 h-4 text-primary" />
                Contact Me
              </a>
              <a href="https://github.com/jerome784" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto px-8 py-3.5 flex items-center justify-center gap-2 bg-transparent border border-border text-foreground hover:bg-accent/50 hover:-translate-y-1 transition-all duration-300 rounded-lg font-medium shadow-sm">
                View GitHub
              </a>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95, x: 20 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="w-full hidden md:block"
          >
            <TerminalLogs />
          </motion.div>

        </div>
      </Container>
    </section>
  );
}
