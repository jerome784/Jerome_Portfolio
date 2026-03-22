"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { 
  FaPython, FaJava, FaAws, FaDocker, FaJenkins, FaGithub, FaRobot, 
  FaBrain, FaDatabase, FaCodeBranch, FaCogs, FaUsers, FaArrowUp, 
  FaPuzzlePiece, FaCheckCircle, FaLaptopCode 
} from "react-icons/fa";
import { 
  SiC, SiCplusplus, SiMysql, SiFastapi, SiKubernetes, 
  SiTerraform, SiScikitlearn, SiAnaconda, SiPycharm, SiIntellijidea 
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";

const CATEGORIES = [
  "Languages", "Backend Systems", "Cloud Services", "AI & ML", "Tools", "Soft Skills"
] as const;

type Category = typeof CATEGORIES[number];

type Skill = {
  name: string;
  icon: React.ReactNode;
};

const SKILLS: Record<Category, Skill[]> = {
  "Languages": [
    { name: "Python", icon: <FaPython size={56} className="text-[#3776AB]" /> },
    { name: "C", icon: <SiC size={56} className="text-[#A8B9CC]" /> },
    { name: "C++", icon: <SiCplusplus size={56} className="text-[#00599C]" /> },
    { name: "Java", icon: <FaJava size={56} className="text-[#007396]" /> }
  ],
  "Backend Systems": [
    { name: "MySQL", icon: <SiMysql size={56} className="text-[#4479A1]" /> },
    { name: "FastAPI", icon: <SiFastapi size={56} className="text-[#009688]" /> },
    { name: "JDBC / MVC", icon: <FaDatabase size={56} className="text-muted-foreground" /> },
    { name: "JavaFX", icon: <FaLaptopCode size={56} className="text-muted-foreground" /> }
  ],
  "Cloud Services": [
    { name: "AWS", icon: <FaAws size={56} className="text-[#FF9900]" /> },
    { name: "Docker", icon: <FaDocker size={56} className="text-[#2496ED]" /> },
    { name: "Jenkins", icon: <FaJenkins size={56} className="text-[#D24939]" /> },
    { name: "Kubernetes", icon: <SiKubernetes size={56} className="text-[#326CE5]" /> },
    { name: "Terraform", icon: <SiTerraform size={56} className="text-[#7B42BC]" /> },
    { name: "CI/CD", icon: <FaCodeBranch size={56} className="text-muted-foreground" /> }
  ],
  "AI & ML": [
    { name: "LangChain", icon: <FaRobot size={56} className="text-foreground" /> },
    { name: "MLflow", icon: <FaCogs size={56} className="text-primary" /> },
    { name: "Scikit-Learn", icon: <SiScikitlearn size={56} className="text-[#F7931E]" /> },
    { name: "Hugging Face", icon: <FaBrain size={56} className="text-yellow-400" /> },
    { name: "FAISS", icon: <FaDatabase size={56} className="text-blue-500" /> }
  ],
  "Tools": [
    { name: "Git", icon: <FaGithub size={56} className="text-foreground" /> },
    { name: "VS Code", icon: <VscVscode size={56} className="text-[#007ACC]" /> },
    { name: "IntelliJ IDEA", icon: <SiIntellijidea size={56} className="text-white" /> },
    { name: "PyCharm", icon: <SiPycharm size={56} className="text-[#21D789]" /> },
    { name: "Anaconda", icon: <SiAnaconda size={56} className="text-[#44A833]" /> },
    { name: "Maven", icon: <FaCodeBranch size={56} className="text-[#C71A22]" /> }
  ],
  "Soft Skills": [
    { name: "Problem-Solving", icon: <FaPuzzlePiece size={56} className="text-primary" /> },
    { name: "Adaptability", icon: <FaArrowUp size={56} className="text-primary" /> },
    { name: "Team Collab", icon: <FaUsers size={56} className="text-primary" /> },
    { name: "Positive Mindset", icon: <FaCheckCircle size={56} className="text-primary" /> }
  ]
};

export function TechStackSection() {
  const [activeTab, setActiveTab] = useState<Category>("Languages");

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.05 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.9, y: 10 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { duration: 0.3 },
    },
  };

  return (
    <section id="skills" className="py-24 bg-background border-y border-border">
      <div className="container mx-auto px-4 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-4 text-foreground">
            Skills
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Comprehensive breakdown of my technical arsenal and soft skills.
          </p>
        </motion.div>

        {/* Tab Navigation */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {CATEGORIES.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all ${
                activeTab === tab 
                  ? "bg-primary text-primary-foreground shadow-md" 
                  : "bg-card text-muted-foreground border border-border hover:bg-card/80 hover:text-foreground"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Icons Grid */}
        <div className="min-h-[300px]">
          <motion.div
            key={activeTab} // Retriggers animation smoothly when activeTab changes
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 justify-center"
          >
            {SKILLS[activeTab].map((skill) => (
              <motion.div
                key={skill.name}
                variants={itemVariants}
                className="flex flex-col items-center justify-center p-8 bg-card border border-border rounded-xl shadow-sm hover:shadow-md hover:border-primary/50 hover:-translate-y-1 transition-all duration-300 group"
              >
                <div className="mb-5 transform group-hover:scale-110 transition-transform duration-300">
                  {skill.icon}
                </div>
                <h3 className="font-semibold text-foreground text-sm text-center">
                  {skill.name}
                </h3>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
