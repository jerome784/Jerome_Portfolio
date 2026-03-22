"use client";

import { motion } from "framer-motion";
import { GraduationCap, Trophy, FolderDot, BookOpen } from "lucide-react";

export function EducationSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 15 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <section id="education" className="py-24 bg-accent/30 border-y border-border">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          
          {/* Left Column: Education & Training */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-16"
          >
            {/* Education Block */}
            <div>
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 rounded-lg bg-background border border-border flex items-center justify-center text-primary">
                  <GraduationCap size={20} />
                </div>
                <h2 className="text-3xl font-bold tracking-tight text-foreground">Education</h2>
              </div>

              <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-px before:bg-border">
                {/* LPU */}
                <motion.div variants={itemVariants} className="relative flex items-start gap-6 before:absolute before:left-5 before:top-4 before:h-2.5 before:w-2.5 before:rounded-full before:bg-primary before:border-2 before:border-background before:-translate-x-1/2 before:z-10">
                  <div className="pl-10">
                    <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1 block">Aug 2023 - Present</span>
                    <h3 className="text-lg font-semibold text-foreground">Lovely Professional University</h3>
                    <p className="text-muted-foreground text-sm mt-1">B.Tech Computer Science and Engineering</p>
                    <p className="text-xs text-foreground mt-2 font-mono bg-background py-1 px-2.5 rounded border border-border inline-block">CGPA: 7.92</p>
                  </div>
                </motion.div>

                {/* Bishop Hodges HSS */}
                <motion.div variants={itemVariants} className="relative flex items-start gap-6 before:absolute before:left-5 before:top-4 before:h-2.5 before:w-2.5 before:rounded-full before:bg-muted-foreground before:border-2 before:border-background before:-translate-x-1/2 before:z-10">
                  <div className="pl-10">
                    <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1 block">Aug 2022 - May 2023</span>
                    <h3 className="text-lg font-semibold text-foreground">Bishop Hodges HSS</h3>
                    <p className="text-muted-foreground text-sm mt-1">Intermediate</p>
                    <p className="text-xs text-foreground mt-2 font-mono bg-background py-1 px-2.5 rounded border border-border inline-block">Percentage: 89%</p>
                  </div>
                </motion.div>

                {/* Bishop Moore Vidyapith */}
                <motion.div variants={itemVariants} className="relative flex items-start gap-6 before:absolute before:left-5 before:top-4 before:h-2.5 before:w-2.5 before:rounded-full before:bg-muted-foreground before:border-2 before:border-background before:-translate-x-1/2 before:z-10">
                  <div className="pl-10">
                    <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1 block">Jun 2021 - Mar 2022</span>
                    <h3 className="text-lg font-semibold text-foreground">Bishop Moore Vidyapith</h3>
                    <p className="text-muted-foreground text-sm mt-1">Matriculate</p>
                    <p className="text-xs text-foreground mt-2 font-mono bg-background py-1 px-2.5 rounded border border-border inline-block">Percentage: 88%</p>
                  </div>
                </motion.div>
              </div>
            </div>

            {/* Training Block */}
            <motion.div variants={itemVariants}>
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 rounded-lg bg-background border border-border flex items-center justify-center text-primary">
                  <BookOpen size={20} />
                </div>
                <h2 className="text-3xl font-bold tracking-tight text-foreground">Training</h2>
              </div>
              
              <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-px before:bg-border">
                 <motion.div variants={itemVariants} className="relative flex items-start gap-6 before:absolute before:left-5 before:top-4 before:h-2.5 before:w-2.5 before:rounded-full before:bg-primary before:border-2 before:border-background before:-translate-x-1/2 before:z-10">
                  <div className="pl-10">
                    <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1 block">Jun 2025 - Jul 2025</span>
                    <h3 className="text-lg font-semibold text-foreground">Java and MySQL: App Development</h3>
                    <p className="text-muted-foreground text-sm mt-1">Lovely Professional University</p>
                    <ul className="text-sm text-muted-foreground mt-3 space-y-1.5 list-disc list-outside ml-3">
                      <li>Developed end-to-end applications using Core Java and JDBC.</li>
                      <li>Engineered Smart Expense Tracker using MVC architecture.</li>
                    </ul>
                  </div>
                </motion.div>
              </div>
            </motion.div>

          </motion.div>

          {/* Right Column: Achievements & Additional Projects */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="space-y-16"
          >
             <div>
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-10 h-10 rounded-lg bg-background border border-border flex items-center justify-center text-primary">
                    <Trophy size={20} />
                  </div>
                  <h2 className="text-3xl font-bold tracking-tight text-foreground">Achievements</h2>
                </div>
                <div className="flex flex-col gap-4">
                  <motion.div variants={itemVariants} className="p-6 rounded-xl bg-card border border-border shadow-sm flex items-start gap-4">
                    <div className="mt-1 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0 text-sm">
                      ★
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-foreground leading-tight">
                        Ranked in the top 2% nationwide in the NPTEL &quot;Introduction to Machine Learning&quot; course.
                      </h3>
                      <p className="text-xs text-muted-foreground mt-2 font-medium uppercase tracking-wider">October 2025</p>
                    </div>
                  </motion.div>
                  
                  <motion.div variants={itemVariants} className="p-6 rounded-xl bg-card border border-border shadow-sm flex items-start gap-4">
                    <div className="mt-1 w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0 text-sm font-mono font-bold">
                      &lt;/&gt;
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-foreground">
                        Solved 300+ Problems on LeetCode
                      </h3>
                      <p className="text-xs text-muted-foreground mt-2 font-medium uppercase tracking-wider">Algorithmic Problem Solving</p>
                    </div>
                  </motion.div>
                </div>
              </div>

            {/* Additional Projects */}
            <motion.div variants={itemVariants}>
              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 rounded-lg bg-background border border-border flex items-center justify-center text-primary">
                  <FolderDot size={20} />
                </div>
                <h2 className="text-3xl font-bold tracking-tight text-foreground">Additional Projects</h2>
              </div>
              <div className="rounded-xl bg-card border border-border p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-foreground mb-2">Smart Expense Tracker</h3>
                <span className="text-xs font-medium text-muted-foreground mb-4 block uppercase tracking-wider">Java, JavaFX, JDBC, MySQL, MVC</span>
                <p className="text-muted-foreground text-sm space-y-2">
                  <span className="block">• Engineered a complete desktop-based financial management system with secure authentication, real-time tracking, and budget monitoring.</span>
                  <span className="block">• Optimized persistence layer using normalized MySQL schema and consistent validation rules for absolute data integrity.</span>
                </p>
              </div>
            </motion.div>

          </motion.div>
        </div>
      </div>
    </section>
  );
}
