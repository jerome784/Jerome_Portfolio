"use client";

import { Container } from "@/components/ui/container";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal } from "lucide-react";
import { TerminalLogs } from "@/components/terminal-logs";
import { useState, useEffect } from "react";

const ROLES = ["Cloud Engineer", "DevOps Engineer", "MLOps Engineer"];

export function HeroSection() {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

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
              <div className="relative overflow-hidden inline-flex">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={roleIndex}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.3 }}
                    className="text-primary inline-block drop-shadow-sm"
                  >
                    {ROLES[roleIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>
              <motion.span 
                animate={{ opacity: [1, 0] }}
                transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
                className="w-3 md:w-4 h-8 md:h-10 bg-primary ml-2 rounded-sm shadow-[0_0_12px_rgba(249,115,22,0.8)]"
              />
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
              className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
            >
              <a href="https://github.com/jerome784" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto px-8 py-3.5 bg-foreground text-background rounded-lg font-medium hover:bg-foreground/90 hover:-translate-y-1 transition-all duration-300 text-center border border-transparent shadow-sm">
                View GitHub
              </a>
              <a href="mailto:jerinjerome22@gmail.com" className="w-full sm:w-auto px-8 py-3.5 flex items-center justify-center gap-2 bg-transparent border border-border text-foreground hover:bg-accent/50 hover:-translate-y-1 transition-all duration-300 rounded-lg font-medium shadow-sm">
                <Terminal className="w-4 h-4 text-muted-foreground" />
                Email Me
              </a>
              <a href="https://www.linkedin.com/in/jerome-john-8b7ab8288/" target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto px-8 py-3.5 flex items-center justify-center gap-2 bg-transparent border border-border text-foreground hover:bg-accent/50 hover:-translate-y-1 transition-all duration-300 rounded-lg font-medium shadow-sm">
                LinkedIn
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
