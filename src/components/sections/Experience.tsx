"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Briefcase, GraduationCap, Calendar, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";

// Experience data
const experiences = [
  {
    type: "work",
    title: "Data Administrator",
    location: "Kohat, Pakistan",
    period: "2023 - 2024",
    description:
      "Managed and maintained company data to ensure accuracy and consistency. Updated records, performed data cleaning, generated reports, and supported departments with reliable information while maintaining data confidentiality.",
    achievements: [
      "Reduced response latency by 60% through optimized RAG pipeline",
      "Launched 3 AI products generating $2M+ annual revenue",
      "Built team of 8 AI engineers from scratch",
    ],
    tech: ["LangChain", "OpenAI", "Pinecone", "AWS", "Python"],
  },
  {
    type: "education",
    title: "UI/UX Design",
    location: "Kohat, Pakistan",
    period: "2024 - 2025",
    description:
      "Designed user-friendly and visually appealing interfaces for web and mobile applications. Conducted user research, created wireframes and prototypes, and improved user experience based on feedback to ensure smooth and engaging digital interactions.",
    achievements: [
      "Scaled API to handle 10M+ daily requests",
      "Reduced deployment time from hours to minutes",
      "Implemented CI/CD pipeline reducing bugs by 40%",
    ],
    tech: ["Node.js", "PostgreSQL", "Redis", "Docker", "Kubernetes"],
  },
  {
    type: "work",
    title: "Web Scraping",
    location: "Manshera, Pakistan",
    period: "2024 - 2025",
    description:
      "Full-stack development for a SaaS platform. Built features from ideation to deployment, working closely with product and design teams.",
    achievements: [
      "Developed core features used by 50K+ users",
      "Improved application performance by 45%",
      "Led adoption of TypeScript across the team",
    ],
    tech: ["React", "Node.js", "MongoDB", "AWS", "TypeScript"],
  },
  {
    type: "education",
    title: "Generative AI Development",
    location: "Faisalabad, Pakistan",
    period: "2025 - 2026",
    description:
      "Developed and implemented Generative AI solutions to automate processes and improve organizational efficiency. Built AI-powered chatbots and data-driven applications using LLMs, Python, and modern AI frameworks to support business operations.",
    achievements: [
      "Reduced response latency by 60% through optimized RAG pipeline",
      "Launched 3 AI products generating $2M+ annual revenue",
      "Built team of 8 AI engineers from scratch",
    ],
    tech: ["Python", "TensorFlow", "PyTorch", "NLP", "ML"],
  },
];

// Timeline item component
function TimelineItem({
  experience,
  index,
  isLeft,
}: {
  experience: (typeof experiences)[0];
  index: number;
  isLeft: boolean;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <div
      ref={ref}
      className={`relative flex items-center ${
        isLeft ? "md:flex-row-reverse" : ""
      }`}
    >
      {/* Timeline dot */}
      <motion.div
        initial={{ scale: 0 }}
        animate={isInView ? { scale: 1 } : {}}
        transition={{ duration: 0.3, delay: index * 0.1 }}
        className="absolute left-4 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 z-10"
      >
        <div className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 animate-ping opacity-25" />
      </motion.div>

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, x: isLeft ? 20 : -20 }}
        animate={isInView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.5, delay: index * 0.1 }}
        className={`ml-12 md:ml-0 md:w-[calc(50%-2rem)] ${
          isLeft ? "md:mr-auto md:pr-8" : "md:ml-auto md:pl-8"
        }`}
      >
        <div className="p-6 rounded-2xl bg-card border border-border hover:border-primary/30 transition-all duration-300 group">
          {/* Header */}
          <div className="flex items-start gap-4 mb-4">
            <div
              className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${
                experience.type === "work"
                  ? "bg-gradient-to-br from-purple-500 to-pink-500"
                  : "bg-gradient-to-br from-blue-500 to-cyan-500"
              }`}
            >
              {experience.type === "work" ? (
                <Briefcase className="w-6 h-6 text-white" />
              ) : (
                <GraduationCap className="w-6 h-6 text-white" />
              )}
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-lg group-hover:text-primary transition-colors">
                {experience.title}
              </h3>
              <p className="text-primary font-medium">{experience.company}</p>
            </div>
          </div>

          {/* Meta */}
          <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-4">
            <span className="flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              {experience.period}
            </span>
            <span className="flex items-center gap-1">
              <MapPin className="w-4 h-4" />
              {experience.location}
            </span>
          </div>

          {/* Description */}
          <p className="text-muted-foreground text-sm mb-4">
            {experience.description}
          </p>

          {/* Achievements */}
          <ul className="space-y-2 mb-4">
            {experience.achievements.map((achievement, i) => (
              <li
                key={i}
                className="flex items-start gap-2 text-sm text-foreground/80"
              >
                <span className="text-primary mt-1">•</span>
                {achievement}
              </li>
            ))}
          </ul>

          {/* Tech stack */}
          <div className="flex flex-wrap gap-2">
            {experience.tech.map((tech) => (
              <Badge
                key={tech}
                variant="outline"
                className="text-xs bg-muted/50"
              >
                {tech}
              </Badge>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default function Experience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="experience"
      className="relative py-24 sm:py-32 bg-muted/30"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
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
            Experience <span className="gradient-text">Timeline</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            My professional journey through AI and backend development
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-purple-500 via-pink-500 to-cyan-500 transform md:-translate-x-1/2" />

          {/* Timeline items */}
          <div className="space-y-8 md:space-y-12">
            {experiences.map((experience, index) => (
              <TimelineItem
                key={experience.title}
                experience={experience}
                index={index}
                isLeft={index % 2 === 0}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
