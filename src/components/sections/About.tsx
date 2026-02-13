"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Brain, Code2, Database, Rocket, Server, Zap } from "lucide-react";

// Expertise areas with icons
const expertiseAreas = [
  {
    icon: Brain,
    title: "Large Language Models",
    description: "Building and fine-tuning LLMs for production applications",
    color: "from-purple-500 to-pink-500",
  },
  {
    icon: Database,
    title: "RAG Systems",
    description: "Designing retrieval-augmented generation pipelines for accurate responses",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: Server,
    title: "Backend Architecture",
    description: "Creating scalable microservices and API infrastructure",
    color: "from-green-500 to-emerald-500",
  },
  {
    icon: Rocket,
    title: "Scalable APIs",
    description: "Building high-performance REST and GraphQL APIs",
    color: "from-orange-500 to-red-500",
  },
];

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="about"
      className="relative py-24 sm:py-32 bg-background"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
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
            About <span className="gradient-text">Me</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Passionate about building AI-powered solutions that solve real-world problems
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Bio Content */}
          <div className="space-y-6">
            <div className="prose prose-lg dark:prose-invert max-w-none">
              <p className="text-foreground/80 leading-relaxed">
                I am a Backend Engineer and Generative AI Specialist focused on building 
                intelligent, scalable, and automation-driven systems. I design and develop 
                high-performance backend architectures while integrating Large Language 
                Models (LLMs) and AI-powered workflows to solve real-world problems.
              </p>
              <p className="text-foreground/80 leading-relaxed">
                My expertise includes <strong>RAG (Retrieval-Augmented Generation) systems</strong>, 
                API development, AI automation pipelines, LLM integrations, prompt engineering, 
                vector databases, and end-to-end system optimization. I specialize in 
                transforming complex business processes into efficient AI-driven solutions.
              </p>
              <p className="text-foreground/80 leading-relaxed">
                I architect <strong>scalable backend infrastructure</strong> that can handle 
                millions of requests with minimal latency while improving productivity 
                and decision-making.
              </p>
              <p className="text-foreground/80 leading-relaxed">
                <strong>Education:</strong> BS Software Engineering from Kohat University of Science and Technology.
              </p>
            </div>
          </div>

          {/* Quick Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="grid grid-cols-3 gap-4 pt-6"
          >
            {[
              { value: "5+", label: "Years Experience" },
              { value: "50+", label: "Projects Completed" },
              { value: "20+", label: "Happy Clients" },
            ].map((stat, index) => (
              <div
                key={index}
                className="text-center p-4 rounded-xl bg-card border border-border"
              >
                <div className="text-2xl sm:text-3xl font-bold gradient-text">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
        </motion.div>

        {/* Expertise Areas */}
        <div className="lg:col-start-2 lg:row-start-1">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="grid sm:grid-cols-2 gap-4"
          >
          {expertiseAreas.map((area, index) => (
            <motion.div
              key={area.title}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
              className="group relative p-6 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all duration-300 card-hover"
            >
              {/* Gradient overlay on hover */}
              <div
                className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${area.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}
              />

              <div className="relative">
                {/* Icon */}
                <div
                  className={`w-12 h-12 rounded-xl bg-gradient-to-br ${area.color} p-0.5 mb-4`}
                >
                  <div className="w-full h-full rounded-xl bg-card flex items-center justify-center">
                    {(() => {
                      const IconComponent = area.icon;
                      return <IconComponent className="w-6 h-6 text-foreground" />;
                    })()}
                  </div>
                </div>

                {/* Content */}
                <h3 className="font-semibold text-lg mb-2">{area.title}</h3>
                <p className="text-sm text-muted-foreground">
                  {area.description}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
      </div>
    </section>
  );
}
