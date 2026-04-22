"use client";

import { motion } from "framer-motion";
import { FaAws } from "react-icons/fa";
import { Award, FileBadge, ShieldCheck, ExternalLink, Shield } from "lucide-react";

export function CertificationsSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.95, y: 15 },
    visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <section id="certifications" className="py-24 bg-background border-y border-border">
      <div className="container mx-auto px-4 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4 text-foreground">
            Certifications & Licenses
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Professional cloud certifications and specialized course completions.
          </p>
        </motion.div>

        {/* Professional Certifications */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-primary">
              <Shield size={20} />
            </div>
            <h3 className="text-2xl font-bold text-foreground">Certifications</h3>
          </div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {/* AWS Certification Card */}
            <motion.div variants={itemVariants} className="bg-card border border-border rounded-2xl p-6 relative overflow-hidden shadow-sm hover:shadow-md transition-shadow">
              <div className="absolute top-0 right-0 w-40 h-40 bg-primary/5 rounded-full blur-3xl -mt-10 -mr-10 pointer-events-none"></div>
              
              <div className="flex justify-between items-start mb-6 relative z-10">
                <div className="w-16 h-16 bg-[#232F3E] rounded-xl flex items-center justify-center shadow-sm border border-white/10">
                  <FaAws size={36} className="text-[#FF9900]" />
                </div>
                <div className="flex items-center gap-1.5 px-3 py-1 bg-primary/10 text-primary text-xs font-semibold rounded-full border border-primary/20">
                  <span>Active</span>
                  <ShieldCheck size={14} />
                </div>
              </div>

              <div className="relative z-10">
                <h4 className="font-bold text-lg text-foreground mb-1 leading-tight">AWS Certified Cloud Practitioner</h4>
                <p className="text-xs text-muted-foreground font-mono mb-6">(CLF-C02)</p>

                <div className="flex items-center justify-between pt-4 border-t border-border mt-auto">
                  <span className="text-sm text-muted-foreground">Issued <strong className="text-foreground">Feb 2026</strong></span>
                  <a href="https://drive.google.com/drive/u/0/folders/17grSWJHJ3YrHtlCkgfhwFcfXc63av7TT" target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-primary hover:text-primary-light flex items-center gap-1.5 transition-colors">
                    Verify <ExternalLink size={14} />
                  </a>
                </div>
              </div>
            </motion.div>

            {/* AWS Solutions Architect Certification Card */}
            <motion.div variants={itemVariants} className="bg-card border border-border rounded-2xl p-6 relative overflow-hidden shadow-sm hover:shadow-md transition-shadow">
              <div className="absolute top-0 right-0 w-40 h-40 bg-primary/5 rounded-full blur-3xl -mt-10 -mr-10 pointer-events-none"></div>
              
              <div className="flex justify-between items-start mb-6 relative z-10">
                <div className="w-16 h-16 bg-[#232F3E] rounded-xl flex items-center justify-center shadow-sm border border-white/10">
                  <FaAws size={36} className="text-[#FF9900]" />
                </div>
                <div className="flex items-center gap-1.5 px-3 py-1 bg-primary/10 text-primary text-xs font-semibold rounded-full border border-primary/20">
                  <span>Active</span>
                  <ShieldCheck size={14} />
                </div>
              </div>

              <div className="relative z-10">
                <h4 className="font-bold text-lg text-foreground mb-1 leading-tight">AWS Certified Solutions Architect – Associate</h4>
                <p className="text-xs text-muted-foreground font-mono mb-6">(SAA-C03)</p>

                <div className="flex items-center justify-between pt-4 border-t border-border mt-auto">
                  <span className="text-sm text-muted-foreground">Issued <strong className="text-foreground">2026</strong></span>
                  <a href="https://drive.google.com/drive/u/0/folders/17grSWJHJ3YrHtlCkgfhwFcfXc63av7TT" target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-primary hover:text-primary-light flex items-center gap-1.5 transition-colors">
                    Verify <ExternalLink size={14} />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Course Certificates */}
        <div>
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-lg bg-card border border-border flex items-center justify-center text-foreground">
              <FileBadge size={20} />
            </div>
            <h3 className="text-2xl font-bold text-foreground">Course Certificates</h3>
          </div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 gap-4"
          >
            {[
              { title: "Introduction to Machine Learning", issuer: "NPTEL", date: "Oct 2025" },
              { title: "Cloud Computing", issuer: "NPTEL", date: "Oct 2025" },
              { title: "Python for AI, Data Science and Dev", issuer: "IBM", date: "Jul 2025" },
              { title: "Design and Analysis of Algorithms", issuer: "NPTEL", date: "Apr 2025" },
              { title: "Tools For Data Science", issuer: "IBM", date: "Nov 2024" },
            ].map((cert, index) => (
              <motion.a 
                href="https://drive.google.com/drive/u/0/folders/1c67flwbTjcxwdcdQvbFBtZypRGXdHnwK" 
                target="_blank" 
                rel="noopener noreferrer"
                key={index} 
                variants={itemVariants} 
                className="flex flex-col sm:flex-row sm:items-center justify-between p-5 rounded-xl bg-card border border-border hover:border-primary/50 hover:shadow-md hover:-translate-y-1 transition-all duration-300 cursor-pointer group"
              >
                <div className="flex items-start gap-4">
                  <div className="mt-1">
                    <Award size={20} className="text-muted-foreground group-hover:text-primary transition-colors" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground">{cert.title}</h4>
                    <p className="text-sm text-muted-foreground mt-1">{cert.issuer}</p>
                  </div>
                </div>
                <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mt-4 sm:mt-0 bg-background px-3 py-1.5 rounded-md border border-border whitespace-nowrap">
                  {cert.date}
                </div>
              </motion.a>
            ))}
          </motion.div>
        </div>

      </div>
    </section>
  );
}
