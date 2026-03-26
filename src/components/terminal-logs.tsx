"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const LOGS = [
  "INFO [system]: Initiating DevOps Pipeline sequence...",
  "INFO [docker]: Building container image jerome/portfolio:latest",
  "WARN [security]: Scanning for vulnerabilities... 0 found.",
  "INFO [aws-cli]: Authenticating with AWS IAM...",
  "INFO [terraform]: Plan: 3 to add, 0 to change, 0 to destroy.",
  "INFO [jenkins]: Triggering build #402 initiated by webhook.",
  "INFO [kubernetes]: Rolling update deployment/frontend...",
  "INFO [mlflow]: Tracking experiment #19 - RAG Model...",
  "INFO [faiss]: Index optimization complete. Vector space healthy.",
  "INFO [system]: All health checks passed. Routing traffic.",
];

export function TerminalLogs() {
  const [activeLogs, setActiveLogs] = useState<string[]>([]);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    let currentIndex = 0;
    
    // Initial start delay
    const timeout = setTimeout(() => {
      const interval = setInterval(() => {
        setActiveLogs(prev => {
          const timeString = new Date().toISOString().split('T')[1].slice(0, 8);
          // Append unique id to prevent React key collision on repeated logs
          const rawLog = LOGS[currentIndex % LOGS.length];
          const nextLog = `[${timeString}] ${rawLog}`;
          
          const newLogs = [...prev, nextLog];
          if (newLogs.length > 6) newLogs.shift();
          return newLogs;
        });
        currentIndex++;
      }, 1500); // New log every 1.5 seconds

      return () => clearInterval(interval);
    }, 1000);

    return () => clearTimeout(timeout);
  }, []);

  if (!isClient) return null;

  return (
    <div className="w-full max-w-lg mx-auto bg-[#0a0a0a] border border-border rounded-xl overflow-hidden shadow-[0_0_30px_rgba(249,115,22,0.15)] font-mono text-[10px] sm:text-xs">
      {/* Terminal Header */}
      <div className="relative z-10 flex items-center px-4 py-3 bg-[#111] border-b border-border gap-2 shadow-sm">
        <div className="flex gap-1.5 shrink-0">
          <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
          <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
          <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
        </div>
        <span className="ml-3 text-muted-foreground text-[10px] tracking-widest font-semibold uppercase truncate">jerome@production-server:~</span>
      </div>
      
      {/* Terminal Body */}
      <div className="p-5 h-[240px] flex flex-col justify-end bg-gradient-to-b from-[#0a0a0a] to-[#0d0d0d] relative z-0 overflow-hidden">
        <AnimatePresence initial={false}>
          {activeLogs.map((log) => (
            <motion.div
              key={log}
              initial={{ opacity: 0, x: -10, height: 0 }}
              animate={{ opacity: 1, x: 0, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="mb-1.5"
            >
              <span className={
                log.includes("WARN") ? "text-yellow-400" : 
                log.includes("security") ? "text-green-400" : 
                log.includes("INFO") ? "text-primary-light" :
                "text-foreground/80"
              }>
                {log}
              </span>
            </motion.div>
          ))}
        </AnimatePresence>
        <div className="mt-3 flex items-center gap-2">
           <span className="text-secondary font-bold">root@jerome:~$</span>
           <motion.span 
             animate={{ opacity: [1, 0, 1] }} 
             transition={{ duration: 1, repeat: Infinity }}
             className="w-2 h-[14px] bg-primary inline-block"
           />
        </div>
      </div>
    </div>
  );
}
