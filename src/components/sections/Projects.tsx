"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { ExternalLink, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

// Projects data
const projects = [
  {
    title: "AI Chatbot with RAG",
    description:
      "An intelligent chatbot system powered by RAG (Retrieval-Augmented Generation) that provides accurate, context-aware responses by combining LLM capabilities with a vector database for knowledge retrieval.",
    image: "/api/placeholder/600/400",
    techStack: ["LangChain", "OpenAI", "Pinecone", "FastAPI", "React"],
    github: "https://github.com",
    demo: "https://example.com",
    featured: true,
  },
  {
    title: "Resume Analyzer using LLM",
    description:
      "A sophisticated resume analysis tool that leverages LLMs to extract key information, evaluate candidate fit, and provide intelligent recommendations for both job seekers and recruiters.",
    image: "/api/placeholder/600/400",
    techStack: ["GPT-4", "Python", "Next.js", "PostgreSQL", "TailwindCSS"],
    github: "https://github.com",
    demo: "https://example.com",
    featured: true,
  },
  {
    title: "AI SaaS Application",
    description:
      "A full-featured AI-powered SaaS platform with user authentication, subscription management, and AI credits system. Includes dashboards, analytics, and automated workflows.",
    image: "/api/placeholder/600/400",
    techStack: ["Next.js", "Stripe", "OpenAI", "Prisma", "AWS"],
    github: "https://github.com",
    demo: "https://example.com",
    featured: true,
  },
  {
    title: "Scalable REST API with Auth",
    description:
      "A production-ready REST API architecture with JWT authentication, rate limiting, caching strategies, and comprehensive documentation. Handles millions of requests efficiently.",
    image: "/api/placeholder/600/400",
    techStack: ["FastAPI", "PostgreSQL", "Redis", "Docker", "JWT"],
    github: "https://github.com",
    demo: "https://example.com",
    featured: false,
  },
  {
    title: "Real-time Notification System",
    description:
      "A real-time notification infrastructure using WebSockets, supporting millions of concurrent connections with message queuing, delivery tracking, and multi-platform support.",
    image: "/api/placeholder/600/400",
    techStack: ["Node.js", "Socket.io", "RabbitMQ", "Redis", "Docker"],
    github: "https://github.com",
    demo: "https://example.com",
    featured: false,
  },
  {
    title: "Dockerized Microservice App",
    description:
      "A microservices architecture with container orchestration, service mesh, centralized logging, and monitoring. Includes CI/CD pipelines and automated deployments.",
    image: "/api/placeholder/600/400",
    techStack: ["Docker", "Kubernetes", "gRPC", "Prometheus", "Grafana"],
    github: "https://github.com",
    demo: "https://example.com",
    featured: false,
  },
];

// Tech stack badge colors
const techColors: Record<string, string> = {
  LangChain: "bg-purple-500/10 text-purple-400 border-purple-500/20",
  OpenAI: "bg-green-500/10 text-green-400 border-green-500/20",
  "GPT-4": "bg-green-500/10 text-green-400 border-green-500/20",
  Pinecone: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  FastAPI: "bg-teal-500/10 text-teal-400 border-teal-500/20",
  React: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
  Python: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
  "Next.js": "bg-gray-500/10 text-gray-300 border-gray-500/20",
  PostgreSQL: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  TailwindCSS: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
  Stripe: "bg-purple-500/10 text-purple-400 border-purple-500/20",
  Prisma: "bg-slate-500/10 text-slate-300 border-slate-500/20",
  AWS: "bg-orange-500/10 text-orange-400 border-orange-500/20",
  Redis: "bg-red-500/10 text-red-400 border-red-500/20",
  Docker: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  JWT: "bg-pink-500/10 text-pink-400 border-pink-500/20",
  "Node.js": "bg-green-500/10 text-green-400 border-green-500/20",
  "Socket.io": "bg-gray-500/10 text-gray-300 border-gray-500/20",
  RabbitMQ: "bg-orange-500/10 text-orange-400 border-orange-500/20",
  Kubernetes: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  gRPC: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
  Prometheus: "bg-red-500/10 text-red-400 border-red-500/20",
  Grafana: "bg-orange-500/10 text-orange-400 border-orange-500/20",
};

export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="projects"
      className="relative py-24 sm:py-32 bg-background"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/3 -right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 -left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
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
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A collection of AI-powered solutions and robust backend systems I&apos;ve built
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative flex flex-col"
            >
              <div className="relative h-full p-6 rounded-2xl bg-card border border-border hover:border-primary/30 transition-all duration-300 overflow-hidden card-hover">
                {/* Gradient glow on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Featured badge */}
                {project.featured && (
                  <div className="absolute top-4 right-4 z-10">
                    <Badge className="bg-gradient-to-r from-purple-500 to-pink-500 text-white border-0">
                      Featured
                    </Badge>
                  </div>
                )}

                {/* Project placeholder image */}
                <div className="relative h-48 mb-6 rounded-xl overflow-hidden bg-gradient-to-br from-purple-600/20 via-pink-600/20 to-cyan-600/20">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-4xl font-bold text-white/20">
                      {project.title.split(" ").map((word) => word[0]).join("")}
                    </div>
                  </div>
                  {/* Overlay on hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>

                {/* Content */}
                <div className="relative flex-1 flex flex-col">
                  <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4 flex-1">
                    {project.description}
                  </p>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.techStack.map((tech) => (
                      <Badge
                        key={tech}
                        variant="outline"
                        className={`text-xs ${
                          techColors[tech] || "bg-muted text-muted-foreground"
                        }`}
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>

                  {/* Action buttons */}
                  <div className="flex gap-3">
                    <Button
                      size="sm"
                      variant="outline"
                      className="flex-1 gap-2"
                      onClick={() => window.open(project.github, "_blank")}
                    >
                      <Github className="w-4 h-4" />
                      Code
                    </Button>
                    <Button
                      size="sm"
                      className="flex-1 gap-2 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white"
                      onClick={() => window.open(project.demo, "_blank")}
                    >
                      <ExternalLink className="w-4 h-4" />
                      Demo
                    </Button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View More Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-center mt-12"
        >
        </motion.div>
      </div>
    </section>
  );
}
