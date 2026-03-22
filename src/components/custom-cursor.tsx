"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Code2 } from "lucide-react";

export function CustomCursor() {
  const [mousePosition, setMousePosition] = useState({ x: -100, y: -100 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    let frameId: number;
    const updateMousePosition = (e: MouseEvent) => {
      // Use requestAnimationFrame for smoother performance
      frameId = requestAnimationFrame(() => {
        setMousePosition({ x: e.clientX, y: e.clientY });
      });
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName.toLowerCase() === "a" || 
        target.tagName.toLowerCase() === "button" ||
        target.closest("a") || 
        target.closest("button")
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener("mousemove", updateMousePosition, { passive: true });
    window.addEventListener("mouseover", handleMouseOver, { passive: true });

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("mousemove", updateMousePosition);
      window.removeEventListener("mouseover", handleMouseOver);
    };
  }, []);

  return (
    <div className="hidden md:block pointer-events-none fixed inset-0 z-[9999] overflow-hidden">
      {/* Tiny solid dot following almost exactly */}
      <motion.div
        className="absolute top-0 left-0 w-2 h-2 bg-primary rounded-full mix-blend-screen"
        animate={{
          x: mousePosition.x - 4,
          y: mousePosition.y - 4,
          scale: isHovering ? 0 : 1,
          opacity: 1
        }}
        transition={{ type: "tween", ease: "linear", duration: 0 }}
      />
      
      {/* Outer trailing circle with code icon */}
      <motion.div
        className="absolute top-0 left-0 flex items-center justify-center"
        animate={{
          x: mousePosition.x - 24,
          y: mousePosition.y - 24,
        }}
        transition={{ type: "spring", stiffness: 350, damping: 28, mass: 0.5 }}
      >
        <motion.div
          className="w-12 h-12 rounded-full border flex items-center justify-center bg-background/30 backdrop-blur-sm"
          animate={{
            scale: isHovering ? 1.2 : 1,
            borderColor: isHovering ? "rgba(249, 115, 22, 1)" : "rgba(249, 115, 22, 0.3)",
          }}
          transition={{ duration: 0.2 }}
        >
          {isHovering && (
             <Code2 size={16} className="text-primary absolute" />
          )}
        </motion.div>
      </motion.div>
    </div>
  );
}
