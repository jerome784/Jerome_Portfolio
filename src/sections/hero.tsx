"use client";

import { Container } from "@/components/ui/container";
import { motion } from "framer-motion";
import { Terminal } from "lucide-react";
import { TerminalLogs } from "@/components/terminal-logs";

export function HeroSection() {
  return (
    <section className="relative pt-32 pb-16 md:pt-48 md:pb-32 overflow-hidden bg-background">
      <Container className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-secondary/10 border border-secondary/20 text-secondary text-xs sm:text-sm font-mono mb-8"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-secondary"></span>
              </span>
              System Status: Deploying resilient infrastructure
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut", delay: 0.1 }}
              className="text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-tight text-foreground"
            >
              Automating <br className="hidden sm:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-primary bg-[length:200%_auto] animate-text-gradient">
                Scalable Systems
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-lg md:text-xl text-foreground/70 mb-10 max-w-xl"
            >
              Hi, I&apos;m <span className="font-semibold text-foreground">Jerome Philip John</span>. 
              A Cloud & DevOps Engineer and AI/ML Enthusiast. Building reliable CI/CD pipelines, containerized architectures, and applied MLOps systems for production scale.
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
