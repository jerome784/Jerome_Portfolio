"use client";

import { motion } from "framer-motion";
import { Terminal } from "lucide-react";

export function AboutSection() {
  return (
    <section id="about" className="py-24 bg-card border-y border-border">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="md:col-span-4"
          >
            <div className="aspect-square rounded-2xl bg-background border border-border flex items-center justify-center relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-50"></div>
              <Terminal size={64} className="text-primary/40 group-hover:scale-110 transition-transform duration-500" />
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="md:col-span-8"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-secondary text-foreground text-xs font-semibold mb-6 uppercase tracking-wider">
              Profile Summary
            </div>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6 text-foreground">
              Building Resilient Cloud Infrastructures.
            </h2>
            
            <div className="space-y-5 text-muted-foreground text-[1.05rem] leading-relaxed">
              <p>
                I am a passionate <strong className="text-foreground">Cloud & DevOps Engineer</strong> pursuing my B.Tech in Computer Science at Lovely Professional University. I specialize in designing scalable architectures, automating CI/CD pipelines, and bridging the gap between raw code and production-ready deployments.
              </p>
              <p>
                My core expertise revolves around orchestrating complex systems using modern DevOps tools. I establish rigorous version control methodologies with <strong className="text-foreground">Git</strong>, build reproducible infrastructure-as-code using <strong className="text-foreground">Terraform</strong>, and construct secure, high-availability delivery pipelines by containerizing applications with <strong className="text-foreground">Docker</strong> and automating deployments using <strong className="text-foreground">Jenkins</strong>. 
              </p>
              <p>
                As a technical hybrid, I combine my foundational engineering skills with an active focus on <strong className="text-foreground">Machine Learning and MLOps</strong>. From managing MLflow experimental tracking for predictive enterprise pipelines to engineering end-to-end Retrieval-Augmented Generation (RAG) models, I ensure AI solutions are just as resilient and scalable as the infrastructure they run on.
              </p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
