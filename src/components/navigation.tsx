"use client";

import { useState, useEffect } from "react";
import { Container } from "./ui/container";
import { Github, Linkedin, Mail } from "lucide-react";

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 border-b ${
        scrolled
          ? "bg-background/80 backdrop-blur-md border-border"
          : "bg-transparent border-transparent"
      }`}
    >
      <Container>
        <div className="flex items-center justify-between h-16">
          <div className="font-mono text-xl font-bold tracking-tighter">
            <span className="text-primary">{">"}</span>
            Engineer
            <span className="text-primary">_</span>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-foreground/80">
            <a href="#about" className="hover:text-primary transition-colors">About</a>
            <a href="#skills" className="hover:text-primary transition-colors">Skills</a>
            <a href="#projects" className="hover:text-primary transition-colors">Projects</a>
            <a href="#certifications" className="hover:text-primary transition-colors">Certifications</a>
            <a href="#education" className="hover:text-primary transition-colors">Education</a>
          </nav>

          <div className="flex items-center gap-4">
             <a href="https://github.com/jerome784" target="_blank" rel="noreferrer" className="text-foreground/80 hover:text-primary transition-colors">
               <Github className="w-5 h-5" />
             </a>
             <a href="https://www.linkedin.com/in/jerome-philip-john-a30999285/" target="_blank" rel="noreferrer" className="text-foreground/80 hover:text-primary transition-colors">
               <Linkedin className="w-5 h-5" />
             </a>
             <a href="mailto:jerinjerome22@gmail.com" className="hidden md:flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary border border-primary/20 rounded-md hover:bg-primary/20 transition-colors text-sm font-medium">
               <Mail className="w-4 h-4" />
               Connect
             </a>
          </div>
        </div>
      </Container>
    </header>
  );
}
