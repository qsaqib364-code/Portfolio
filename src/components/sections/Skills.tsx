"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { 
  Brain, 
  Code2, 
  Cloud, 
  Database, 
  GitBranch, 
  Layers,
  MessageSquare,
  Sparkles,
  Terminal,
  Zap
} from "lucide-react";

// Skills data organized by category
const skillCategories = [
  {
    title: "Generative AI",
    icon: Brain,
    color: "from-purple-500 to-pink-500",
    skills: [
      { name: "LangChain", level: 95 },
      { name: "OpenAI API", level: 95 },
      { name: "Hugging Face Pipelines", level: 90 },
      { name: "RAG Systems", level: 92 },
      { name: "Prompt Engineering", level: 98 },
      { name: "Vector Databases", level: 88 },
    ],
  },
  {
    title: "Backend Development",
    icon: Server,
    color: "from-blue-500 to-cyan-500",
    skills: [
      { name: "Python", level: 95 },
      { name: "Flask", level: 90 },
      { name: "FastAPI", level: 92 },
      { name: "MySQL", level: 88 },
      { name: "MongoDB", level: 85 },
      { name: "Redis", level: 82 },
    ],
  },
  {
    title: "DevOps & Cloud",
    icon: Cloud,
    color: "from-green-500 to-emerald-500",
    skills: [
      { name: "Docker", level: 92 },
      { name: "Kubernetes", level: 85 },
      { name: "AWS", level: 88 },
      { name: "GCP", level: 82 },
      { name: "Github", level: 90 },
      { name: "Terraform", level: 78 },
    ],
  },
];

// Additional skills with icons
const additionalSkills = [
  { name: "TypeScript", icon: Code2 },
  { name: "React", icon: Layers },
  { name: "Next.js", icon: Zap },
  { name: "GraphQL", icon: Database },
  { name: "Git", icon: GitBranch },
  { name: "Linux", icon: Terminal },
  { name: "Chatbots", icon: MessageSquare },
  { name: "Fine-tuning", icon: Sparkles },
];

// Server icon component since it's not in lucide-react
function Server({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect width="20" height="8" x="2" y="2" rx="2" ry="2" />
      <rect width="20" height="8" x="2" y="14" rx="2" ry="2" />
      <line x1="6" x2="6.01" y1="6" y2="6" />
      <line x1="6" x2="6.01" y1="18" y2="18" />
    </svg>
  );
}

// Skill bar component with animation
function SkillBar({ name, level, delay }: { name: string; level: number; delay: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <div ref={ref} className="space-y-2">
      <div className="flex justify-between items-center">
        <span className="text-sm font-medium">{name}</span>
        <span className="text-xs text-muted-foreground">{level}%</span>
      </div>
      <div className="h-2 bg-muted rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={isInView ? { width: `${level}%` } : {}}
          transition={{ duration: 1, delay: delay, ease: "easeOut" }}
          className="h-full rounded-full bg-gradient-to-r from-primary to-primary/70"
        />
      </div>
    </div>
  );
}

export default function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="skills"
      className="relative py-24 sm:py-32 bg-muted/30"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4">
            Technical <span className="gradient-text">Skills</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A comprehensive toolkit spanning AI, backend development, and cloud infrastructure
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid lg:grid-cols-3 gap-6 lg:gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: categoryIndex * 0.1 }}
              className="relative group"
            >
              <div className="p-6 rounded-2xl bg-card border border-border hover:border-primary/30 transition-all duration-300 h-full">
                {/* Gradient glow effect */}
                <div
                  className={`absolute -inset-0.5 bg-gradient-to-r ${category.color} rounded-2xl opacity-0 group-hover:opacity-10 blur transition-opacity duration-300`}
                />

                {/* Header */}
                <div className="relative flex items-center gap-3 mb-6">
                  <div
                    className={`w-12 h-12 rounded-xl bg-gradient-to-br ${category.color} p-0.5`}
                  >
                    <div className="w-full h-full rounded-xl bg-card flex items-center justify-center">
                      <category.icon className="w-6 h-6" />
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold">{category.title}</h3>
                </div>

                {/* Skills List */}
                <div className="relative space-y-4">
                  {category.skills.map((skill, skillIndex) => (
                    <SkillBar
                      key={skill.name}
                      name={skill.name}
                      level={skill.level}
                      delay={0.2 + categoryIndex * 0.1 + skillIndex * 0.05}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
