"use client";

import { motion } from "framer-motion";
import { ArrowRight, Database, FileText, BrainCircuit, MessageSquare, Server, Cpu, Layers } from "lucide-react";

export function CaseStudySection() {
  return (
    <section id="projects" className="py-24 bg-background">
      <div className="container mx-auto px-4 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4 text-foreground">
            Featured Case Studies
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Deep dives into complex engineering problems and the end-to-end architectures designed to solve them.
          </p>
        </motion.div>

        {/* Case Study 1: Medical RAG Chatbot */}
        <div className="mb-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary text-foreground text-sm font-medium mb-6">
                <BrainCircuit size={16} /> MLOps & AI
              </div>
              <h3 className="text-3xl font-bold mb-6 text-foreground">Medical RAG Chatbot</h3>
              
              <div className="space-y-6">
                <div className="p-5 rounded-xl border border-border bg-card">
                  <h4 className="font-semibold text-foreground mb-2">The Problem</h4>
                  <p className="text-sm text-muted-foreground">
                    Healthcare queries require strict accuracy. General-purpose LLMs are prone to dangerous hallucinations when providing medical advice without grounded context.
                  </p>
                </div>
                
                <div className="p-5 rounded-xl border border-border bg-card">
                  <h4 className="font-semibold text-foreground mb-2">The Solution</h4>
                  <p className="text-sm text-muted-foreground">
                    Engineered a Retrieval-Augmented Generation (RAG) system utilizing FAISS for fast vector search, Sentence Transformers for dense embeddings, and Mistral Instruct. Information is constrained exclusively to ingested medical PDFs.
                  </p>
                </div>

                <div className="p-5 rounded-xl border border-border bg-card">
                  <h4 className="font-semibold text-foreground mb-2">The Impact</h4>
                  <p className="text-sm text-muted-foreground">
                    Delivered a reliable, hallucination-free medical assistant capable of accurately retrieving and synthesizing knowledge strictly from verified clinical documents.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* RAG Pipeline Visual Diagram */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-card border border-border rounded-2xl p-8 relative overflow-hidden"
            >
              <h4 className="text-xs font-semibold text-muted-foreground mb-8 text-center tracking-widest uppercase">System Architecture</h4>
              
              <div className="relative max-w-md mx-auto">
                <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none">
                  <svg className="w-full h-full" style={{ position: 'absolute', top: 0, left: 0 }}>
                    <path d="M 120,60 L 120,120" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" className="text-border" fill="none" />
                    <path d="M 120,170 L 120,230" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" className="text-border" fill="none" />
                    <path d="M 320,60 L 320,120" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" className="text-border" fill="none" />
                    <path d="M 320,170 L 320,230" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" className="text-border" fill="none" />
                    <path d="M 150,250 L 290,250" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" className="text-border" fill="none" />
                    <path d="M 320,270 L 320,330" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" className="text-border" fill="none" />
                  </svg>
                </div>

                <div className="relative z-10 flex flex-col gap-6">
                  {/* Top Row: Ingestion & Querying */}
                  <div className="flex justify-between">
                    <div className="flex flex-col items-center gap-2">
                      <div className="w-14 h-14 rounded-xl bg-background border border-border flex items-center justify-center">
                        <FileText className="text-primary w-6 h-6" />
                      </div>
                      <span className="text-xs text-muted-foreground">Medical PDFs</span>
                    </div>
                    
                    <div className="flex flex-col items-center gap-2">
                      <div className="w-14 h-14 rounded-xl bg-background border border-border flex items-center justify-center">
                        <MessageSquare className="text-primary w-6 h-6" />
                      </div>
                      <span className="text-xs text-muted-foreground">User Query</span>
                    </div>
                  </div>

                  {/* Second Row: Processing */}
                  <div className="flex justify-between">
                    <div className="flex flex-col items-center gap-2">
                      <div className="w-14 h-14 rounded-xl bg-background border border-border flex items-center justify-center">
                        <Layers className="text-primary w-6 h-6" />
                      </div>
                      <span className="text-xs text-muted-foreground">Text Chunking</span>
                    </div>

                    <div className="flex flex-col items-center gap-2">
                      <div className="w-14 h-14 rounded-xl bg-background border border-border flex items-center justify-center">
                        <Cpu className="text-primary w-6 h-6" />
                      </div>
                      <span className="text-xs text-muted-foreground">Embeddings</span>
                    </div>
                  </div>

                  {/* Third Row: Vector DB and Generation */}
                  <div className="flex justify-between items-center">
                    <div className="flex flex-col items-center gap-2">
                      <div className="w-14 h-14 rounded-xl bg-primary border border-primary flex items-center justify-center text-primary-foreground">
                        <Database className="w-6 h-6" />
                      </div>
                      <span className="text-xs font-medium text-foreground">FAISS Index</span>
                    </div>

                    <ArrowRight className="text-muted-foreground w-4 h-4" />

                    <div className="flex flex-col items-center gap-2">
                      <div className="w-14 h-14 rounded-xl bg-primary border border-primary flex items-center justify-center text-primary-foreground">
                        <BrainCircuit className="w-6 h-6" />
                      </div>
                      <span className="text-xs font-medium text-foreground">Mistral LLM</span>
                    </div>
                  </div>
                  
                  {/* Bottom: Result */}
                  <div className="flex justify-end mt-2 pr-[8px]">
                    <div className="flex flex-col items-center gap-2">
                      <div className="w-12 h-12 rounded-lg bg-foreground border border-border flex items-center justify-center text-background">
                        <Server className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-medium text-foreground">Grounded Answer</span>
                    </div>
                  </div>

                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Case Study 2: Hotel Reservation MLOps */}
        <div className="mb-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-card border border-border rounded-2xl p-8 relative overflow-hidden flex flex-col items-center justify-center min-h-[400px] order-2 lg:order-1"
            >
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
              
              <div className="relative z-10 flex flex-col items-center gap-8">
                 <div className="flex gap-4">
                    <div className="w-14 h-14 bg-background border border-border rounded-xl flex items-center justify-center shadow-sm">
                       <Database className="text-primary w-6 h-6" />
                    </div>
                    <div className="w-14 h-14 bg-background border border-border rounded-xl flex items-center justify-center shadow-sm">
                       <ArrowRight className="text-muted-foreground w-6 h-6" />
                    </div>
                    <div className="w-14 h-14 bg-background border border-border rounded-xl flex items-center justify-center shadow-sm">
                       <Cpu className="text-primary w-6 h-6" />
                    </div>
                 </div>
                 <div className="flex gap-4">
                    <div className="px-6 py-3 bg-primary text-primary-foreground rounded-lg flex items-center justify-center text-sm font-medium shadow-sm">
                       MLflow Tracking
                    </div>
                 </div>
              </div>
              
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="order-1 lg:order-2"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary text-foreground text-sm font-medium mb-6">
                <Server size={16} /> Data & MLOps
              </div>
              <h3 className="text-3xl font-bold mb-6 text-foreground">Hotel Cancellation Pipeline MLOps</h3>
              
              <div className="space-y-6">
                <div className="p-5 rounded-xl border border-border bg-card">
                  <h4 className="font-semibold text-foreground mb-2">The Problem</h4>
                  <p className="text-sm text-muted-foreground">
                    High rates of hotel reservation cancellations lead to revenue unpredictability and misallocated operational resources.
                  </p>
                </div>
                
                <div className="p-5 rounded-xl border border-border bg-card">
                  <h4 className="font-semibold text-foreground mb-2">The Solution</h4>
                  <p className="text-sm text-muted-foreground">
                    Built an end-to-end MLOps pipeline leveraging LightGBM and SMOTE for class imbalance. The architecture seamlessly handles data ingestion from AWS S3, feature engineering, and hyperparameter tuning, tracked via MLflow.
                  </p>
                </div>

                <div className="p-5 rounded-xl border border-border bg-card">
                  <h4 className="font-semibold text-foreground mb-2">The Impact</h4>
                  <p className="text-sm text-muted-foreground">
                    Equipped management with data-driven predictive insights while ensuring the machine learning lifecycle remains fully reproducible and production-ready.
                  </p>
                </div>
              </div>
            </motion.div>

          </div>
        </div>

        {/* Case Study 3: Smart Expense Tracker */}
        <div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-card border border-border rounded-2xl p-8 relative overflow-hidden flex flex-col items-center justify-center min-h-[400px] order-2 lg:order-1"
            >
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
              
              <div className="relative z-10 flex flex-col items-center gap-6 w-full max-w-[200px]">
                 <div className="flex gap-4 justify-center w-full">
                    <div className="w-14 h-14 bg-background border border-border rounded-xl flex items-center justify-center shadow-sm">
                       <Cpu className="text-secondary w-6 h-6" /> 
                    </div>
                    <div className="w-14 h-14 bg-background border border-border rounded-xl flex items-center justify-center shadow-sm">
                       <ArrowRight className="text-muted-foreground w-6 h-6" />
                    </div>
                    <div className="w-14 h-14 bg-background border border-border rounded-xl flex items-center justify-center shadow-sm">
                       <Database className="text-primary w-6 h-6" />
                    </div>
                 </div>
                 <div className="px-6 py-3 bg-secondary text-foreground rounded-lg flex items-center justify-center text-sm font-semibold shadow-[0_0_15px_rgba(244,63,94,0.3)] w-full text-center">
                    MVC Architecture
                 </div>
                 <div className="px-6 py-3 bg-primary text-primary-foreground rounded-lg flex items-center justify-center text-sm font-semibold shadow-[0_0_15px_rgba(249,115,22,0.3)] w-full text-center">
                    MySQL + JDBC
                 </div>
              </div>
              
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="order-1 lg:order-2"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
                <Server size={16} /> Backend Architecture
              </div>
              <h3 className="text-3xl font-bold mb-4 text-foreground">Smart Expense Tracker</h3>
              
              <a href="https://github.com/jerome784/Smart-Expense-Tracker" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-all mb-6 border border-border rounded-lg px-4 py-2 bg-surface hover:-translate-y-1 shadow-sm">
                 <span className="font-semibold text-foreground">View on GitHub</span> <ArrowRight size={14} className="text-primary" />
              </a>
              
              <div className="space-y-6">
                <div className="p-5 rounded-xl border border-border bg-card">
                  <h4 className="font-semibold text-foreground mb-2">The Architecture</h4>
                  <p className="text-sm text-muted-foreground">
                    Engineered a robust Object-Oriented Java application strictly following the Model-View-Controller (MVC) design pattern for high code maintainability and scalability.
                  </p>
                </div>
                
                <div className="p-5 rounded-xl border border-border bg-card">
                  <h4 className="font-semibold text-foreground mb-2">Database Integration</h4>
                  <p className="text-sm text-muted-foreground">
                    Implemented secure Java Database Connectivity (JDBC) linking the local application directly to a relational MySQL database for seamless financial tracking and persistence.
                  </p>
                </div>

                <div className="p-5 rounded-xl border border-border bg-card">
                  <h4 className="font-semibold text-foreground mb-2">The Impact</h4>
                  <p className="text-sm text-muted-foreground">
                    Demonstrated a deep foundational understanding of core software engineering principles, backend database management, and structured application lifecycles.
                  </p>
                </div>
              </div>
            </motion.div>

          </div>
        </div>

      </div>
    </section>
  );
}
