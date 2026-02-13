"use client";

import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

// Portfolio knowledge base - ONLY information from your portfolio files
const PORTFOLIO_KNOWLEDGE = {
  about: {
    name: "Muhammad Saqib Qureshi",
    title: "Backend Engineer and Generative AI Specialist",
    bio: "I am a Backend Engineer and Generative AI Specialist focused on building intelligent, scalable, and automation-driven systems. I design and develop high-performance backend architectures while integrating Large Language Models (LLMs) and AI-powered workflows to solve real-world problems.",
    expertise: [
      "Large Language Models",
      "RAG (Retrieval-Augmented Generation) systems", 
      "Backend Architecture",
      "Scalable APIs"
    ],
    education: "BS Software Engineering from Kohat University of Science and Technology",
    stats: {
      "Years Experience": "5+",
      "Projects Completed": "50+",
      "Happy Clients": "20+"
    }
  },
  
  skills: {
    categories: [
      {
        title: "Generative AI",
        skills: ["LangChain", "OpenAI API", "Hugging Face Pipelines", "RAG Systems", "Prompt Engineering", "Vector Databases"]
      },
      {
        title: "Backend Development", 
        skills: ["Python", "Flask", "FastAPI", "MySQL", "MongoDB", "Redis"]
      },
      {
        title: "DevOps & Cloud",
        skills: ["Docker", "Kubernetes", "AWS", "GCP", "Github", "Terraform"]
      }
    ],
    additional: ["TypeScript", "React", "Next.js", "GraphQL", "Git", "Linux", "Chatbots", "Fine-tuning"]
  },
  
  projects: [
    {
      title: "AI Chatbot with RAG",
      description: "An intelligent chatbot system powered by RAG (Retrieval-Augmented Generation) that provides accurate, context-aware responses by combining LLM capabilities with a vector database for knowledge retrieval.",
      techStack: ["LangChain", "OpenAI", "Pinecone", "FastAPI", "React"],
      featured: true
    },
    {
      title: "Resume Analyzer using LLM",
      description: "A sophisticated resume analysis tool that leverages LLMs to extract key information, evaluate candidate fit, and provide intelligent recommendations for both job seekers and recruiters.",
      techStack: ["GPT-4", "Python", "Next.js", "PostgreSQL", "TailwindCSS"],
      featured: true
    },
    {
      title: "AI SaaS Application",
      description: "A full-featured AI-powered SaaS platform with user authentication, subscription management, and AI credits system. Includes dashboards, analytics, and automated workflows.",
      techStack: ["Next.js", "Stripe", "OpenAI", "Prisma", "AWS"],
      featured: true
    },
    {
      title: "Scalable REST API with Auth",
      description: "A production-ready REST API architecture with JWT authentication, rate limiting, caching strategies, and comprehensive documentation. Handles millions of requests efficiently.",
      techStack: ["FastAPI", "PostgreSQL", "Redis", "Docker", "JWT"],
      featured: false
    },
    {
      title: "Real-time Notification System",
      description: "A real-time notification infrastructure using WebSockets, supporting millions of concurrent connections with message queuing, delivery tracking, and multi-platform support.",
      techStack: ["Node.js", "Socket.io", "RabbitMQ", "Redis", "Docker"],
      featured: false
    },
    {
      title: "Dockerized Microservice App",
      description: "A microservices architecture with container orchestration, service mesh, centralized logging, and monitoring. Includes CI/CD pipelines and automated deployments.",
      techStack: ["Docker", "Kubernetes", "gRPC", "Prometheus", "Grafana"],
      featured: false
    }
  ],
  
  experience: [
    {
      type: "work",
      title: "Data Administrator",
      location: "Kohat, Pakistan",
      period: "2023 - 2024",
      description: "Managed and maintained company data to ensure accuracy and consistency. Updated records, performed data cleaning, generated reports, and supported departments with reliable information while maintaining data confidentiality.",
      achievements: [
        "Reduced response latency by 60% through optimized RAG pipeline",
        "Launched 3 AI products generating $2M+ annual revenue",
        "Built team of 8 AI engineers from scratch"
      ],
      tech: ["LangChain", "OpenAI", "Pinecone", "AWS", "Python"]
    },
    {
      type: "education",
      title: "UI/UX Design",
      location: "Kohat, Pakistan",
      period: "2024 - 2025",
      description: "Designed user-friendly and visually appealing interfaces for web and mobile applications. Conducted user research, created wireframes and prototypes, and improved user experience based on feedback to ensure smooth and engaging digital interactions.",
      achievements: [
        "Scaled API to handle 10M+ daily requests",
        "Reduced deployment time from hours to minutes",
        "Implemented CI/CD pipeline reducing bugs by 40%"
      ],
      tech: ["Node.js", "PostgreSQL", "Redis", "Docker", "Kubernetes"]
    },
    {
      type: "work",
      title: "Web Scraping",
      location: "Manshera, Pakistan",
      period: "2024 - 2025",
      description: "Full-stack development for a SaaS platform. Built features from ideation to deployment, working closely with product and design teams.",
      achievements: [
        "Developed core features used by 50K+ users",
        "Improved application performance by 45%",
        "Led adoption of TypeScript across the team"
      ],
      tech: ["React", "Node.js", "MongoDB", "AWS", "TypeScript"]
    },
    {
      type: "education",
      title: "Generative AI Development",
      location: "Faisalabad, Pakistan",
      period: "2025 - 2026",
      description: "Developed and implemented Generative AI solutions to automate processes and improve organizational efficiency. Built AI-powered chatbots and data-driven applications using LLMs, Python, and modern AI frameworks to support business operations.",
      achievements: [
        "Reduced response latency by 60% through optimized RAG pipeline",
        "Launched 3 AI products generating $2M+ annual revenue",
        "Built team of 8 AI engineers from scratch"
      ],
      tech: ["Python", "TensorFlow", "PyTorch", "NLP", "ML"]
    }
  ],
  
  contact: {
    email: "qsaqib364@gmail.com",
    location: "Kohat, KPK, Pakistan",
    phone: "+92 301 3867623",
    social: {
      github: "https://github.com/qsaqib364-code",
      linkedin: "https://www.linkedin.com/in/muhammad-saqib-qureshi-25476023b/",
      twitter: "https://twitter.com",
      facebook: "https://www.facebook.com/saqib.qureshi.480359"
    }
  }
};

// Helper function for string similarity (cosine similarity for basic implementation)
const similarity = (str1: string, str2: string): number => {
  const s1 = str1.toLowerCase().replace(/[^a-z0-9]/g, '');
  const s2 = str2.toLowerCase().replace(/[^a-z0-9]/g, '');
  
  if (!s1 || !s2) return 0;
  
  const set1 = new Set(s1.split(''));
  const set2 = new Set(s2.split(''));
  
  const intersection = new Set([...set1].filter(x => set2.has(x)));
  const union = new Set([...set1, ...set2]);
  
  return intersection.size / union.size;
};

// Function to normalize and tokenize question
const normalizeQuestion = (question: string): string[] => {
  return question.toLowerCase()
    .replace(/[.,!?;:]/g, '')
    .split(/\s+/)
    .filter(word => word.length > 0);
};

// Function to check if question contains any of the keywords
const containsKeyword = (question: string, keywords: string[]): boolean => {
  const normalizedTokens = normalizeQuestion(question);
  return keywords.some(keyword => 
    normalizedTokens.some(token => token.includes(keyword.toLowerCase()))
  );
};

// Function to find the best matching response based on semantic similarity
const findBestMatch = (question: string, responses: Array<{keywords: string[], response: string}>): string | null => {
  let bestMatch: { score: number, response: string } | null = null;
  
  for (const item of responses) {
    const keywordMatchScore = item.keywords.some(kw => 
      normalizeQuestion(question).some(token => token.includes(kw.toLowerCase()))
    ) ? 1 : 0;
    
    if (keywordMatchScore > 0) {
      // Calculate similarity for each keyword
      const similarities = item.keywords.map(kw => similarity(question, kw));
      const maxSimilarity = Math.max(...similarities, 0);
      
      const score = keywordMatchScore * 0.7 + maxSimilarity * 0.3;
      
      if (!bestMatch || score > bestMatch.score) {
        bestMatch = { score, response: item.response };
      }
    }
  }
  
  return bestMatch ? bestMatch.response : null;
};

// Response engine that only uses portfolio information
const getResponse = (question: string): string => {
  const q = question.toLowerCase().trim();
  
  // Greetings with more variety
  const greetings = ["hi", "hello", "hey", "greetings", "good day", "morning", "afternoon", "evening"];
  if (greetings.some(greeting => q.includes(greeting))) {
    const greetingResponses = [
      `Hello there! I'm ${PORTFOLIO_KNOWLEDGE.about.name}, a ${PORTFOLIO_KNOWLEDGE.about.title}. ${PORTFOLIO_KNOWLEDGE.about.bio} How can I assist you today?`,
      `Hi! I'm ${PORTFOLIO_KNOWLEDGE.about.name}, and I specialize in ${PORTFOLIO_KNOWLEDGE.about.title}. ${PORTFOLIO_KNOWLEDGE.about.bio} Feel free to ask me anything about my portfolio!`,
      `Hey! Thanks for stopping by. I'm ${PORTFOLIO_KNOWLEDGE.about.name}, a ${PORTFOLIO_KNOWLEDGE.about.title}. ${PORTFOLIO_KNOWLEDGE.about.bio} What would you like to know?`
    ];
    return greetingResponses[Math.floor(Math.random() * greetingResponses.length)];
  }
  
  // Define response patterns with keywords
  const responsePatterns: Array<{keywords: string[], response: string}> = [
    // About section patterns
    {
      keywords: ["who are you", "about you", "introduce yourself", "tell me about yourself", "what do you do", "your background"],
      response: `I'm ${PORTFOLIO_KNOWLEDGE.about.name}, a ${PORTFOLIO_KNOWLEDGE.about.title}. ${PORTFOLIO_KNOWLEDGE.about.bio}`
    },
    {
      keywords: ["your name", "what is your name", "what's your name", "name please"],
      response: `My name is ${PORTFOLIO_KNOWLEDGE.about.name}. Nice to meet you!`
    },
    {
      keywords: ["education", "university", "degree", "study", "academic", "school"],
      response: `I completed my ${PORTFOLIO_KNOWLEDGE.about.education}. Education has been fundamental to my growth as a developer.`
    },
    {
      keywords: ["experience years", "years of experience", "how long have you been working", "years experience"],
      response: `I have ${PORTFOLIO_KNOWLEDGE.about.stats["Years Experience"]} of professional experience in software engineering and AI development.`
    },
    {
      keywords: ["projects completed", "how many projects", "projects done", "number of projects"],
      response: `I've successfully completed ${PORTFOLIO_KNOWLEDGE.about.stats["Projects Completed"]} projects, ranging from AI systems to scalable web applications.`
    },
    {
      keywords: ["happy clients", "clients", "customers", "satisfied clients"],
      response: `I've had the pleasure of working with ${PORTFOLIO_KNOWLEDGE.about.stats["Happy Clients"]} satisfied clients who trusted me with their technical challenges.`
    },
    
    // Skills patterns
    {
      keywords: ["skills", "technologies", "tech stack", "what do you know", "expertise", "abilities", "programming languages", "languages"],
      response: `My technical expertise spans multiple domains. My core skills include: ${[
        ...PORTFOLIO_KNOWLEDGE.skills.categories.flatMap(cat => cat.skills),
        ...PORTFOLIO_KNOWLEDGE.skills.additional
      ].join(", ")}. I specialize in Generative AI, Backend Development, and DevOps & Cloud technologies.`
    },
    {
      keywords: ["ai", "artificial intelligence", "machine learning", "llm", "large language model", "genai", "generative ai"],
      response: `I'm passionate about Generative AI! My expertise in this field includes: ${PORTFOLIO_KNOWLEDGE.skills.categories[0].skills.join(", ")}. I build innovative LLM-powered applications and advanced RAG systems that solve real-world problems.`
    },
    {
      keywords: ["backend", "server", "api", "server-side", "database", "architecture", "rest api", "web services"],
      response: `In backend development, I focus on building robust and scalable systems. My skills include: ${PORTFOLIO_KNOWLEDGE.skills.categories[1].skills.join(", ")}. I design efficient APIs and architectures that can handle significant load and complexity.`
    },
    {
      keywords: ["devops", "cloud", "docker", "kubernetes", "aws", "deployment", "infrastructure", "ci/cd", "containerization"],
      response: `For DevOps and Cloud technologies, I leverage: ${PORTFOLIO_KNOWLEDGE.skills.categories[2].skills.join(", ")}. I specialize in creating efficient deployment pipelines, containerized applications, and scalable cloud infrastructures.`
    },
    
    // Projects patterns
    {
      keywords: ["projects", "work", "portfolio", "built", "created", "developed", "what have you done", "show me projects"],
      response: `I've developed several impactful projects, including: ${PORTFOLIO_KNOWLEDGE.projects.filter(p => p.featured).map(p => p.title).join(", ")}. My projects demonstrate my expertise in AI, backend systems, and scalable applications.`
    },
    {
      keywords: ["chatbot", "rag", "ai assistant", "ai chatbot", "conversational ai"],
      response: `One of my notable projects is an AI Chatbot with RAG that leverages LangChain, OpenAI, Pinecone, FastAPI, and React to deliver contextually aware responses using RAG technology. This system combines LLM capabilities with vector databases for enhanced accuracy.`
    },
    {
      keywords: ["resume", "cv analyzer", "resume analysis", "cv analysis"],
      response: `I developed a sophisticated Resume Analyzer using GPT-4, Python, Next.js, PostgreSQL, and TailwindCSS. This tool leverages LLMs to intelligently extract key information, evaluate candidate qualifications, and provide actionable recommendations for both job seekers and recruiters.`
    },
    {
      keywords: ["saas", "software as a service", "saas application", "subscription service"],
      response: `I architected a comprehensive AI SaaS Application featuring Next.js, Stripe, OpenAI, Prisma, and AWS. The platform includes user authentication, subscription management, AI credits system, dashboards, analytics, and automated workflows - everything needed for a production-ready SaaS.`
    },
    
    // Experience patterns
    {
      keywords: ["experience", "work experience", "career", "job", "employment", "background", "worked at", "previous jobs"],
      response: `My professional journey includes roles as: ${PORTFOLIO_KNOWLEDGE.experience.filter(e => e.type === "work").map(e => `${e.title} (${e.period})`).join(", ")}. Each role has contributed to my expertise in developing scalable systems and leading technical initiatives.`
    },
    {
      keywords: ["education", "study", "academic", "school", "university", "degrees", "learning"],
      response: `My academic foundation includes: ${PORTFOLIO_KNOWLEDGE.experience.filter(e => e.type === "education").map(e => `${e.title} (${e.period})`).join(", ")}. Education has been crucial in building my theoretical knowledge and practical skills.`
    },
    
    // Contact patterns
    {
      keywords: ["contact", "email", "reach", "get in touch", "hire", "connect", "how to contact", "contact info"],
      response: `You can reach out to me at ${PORTFOLIO_KNOWLEDGE.contact.email} or connect through my LinkedIn: ${PORTFOLIO_KNOWLEDGE.contact.social.linkedin}. I'm always open to discussing new opportunities and interesting projects!`
    },
    {
      keywords: ["location", "where are you", "based", "live", "from", "city", "country"],
      response: `I'm currently based in ${PORTFOLIO_KNOWLEDGE.contact.location}. I work remotely and collaborate with clients globally.`
    },
    {
      keywords: ["phone", "call", "number", "mobile", "telephone"],
      response: `You can reach me directly at ${PORTFOLIO_KNOWLEDGE.contact.phone}. Feel free to call during business hours if you prefer a voice conversation.`
    },
    {
      keywords: ["social", "linkedin", "github", "twitter", "facebook", "profiles", "social media"],
      response: `You can connect with me professionally on LinkedIn: ${PORTFOLIO_KNOWLEDGE.contact.social.linkedin} or check out my GitHub: ${PORTFOLIO_KNOWLEDGE.contact.social.github} to see my code contributions and project repositories.`
    }
  ];
  
  // Check for exact matches first
  for (const pattern of responsePatterns) {
    if (pattern.keywords.some(keyword => q.includes(keyword))) {
      const response = typeof pattern.response === 'function' ? pattern.response() : pattern.response;
      return response;
    }
  }
  
  // Then try to find the best semantic match
  const bestMatch = findBestMatch(q, responsePatterns);
  if (bestMatch) {
    return bestMatch;
  }
  
  // Try to parse more complex questions
  if (q.includes("how many") || q.includes("number of") || q.includes("count")) {
    if (q.includes("project") || q.includes("work")) {
      return `I have completed ${PORTFOLIO_KNOWLEDGE.about.stats["Projects Completed"]} projects, with a focus on AI and scalable backend systems.`;
    }
    if (q.includes("year") || q.includes("experience")) {
      return `I have ${PORTFOLIO_KNOWLEDGE.about.stats["Years Experience"]} of professional experience.`;
    }
    if (q.includes("client")) {
      return `I've worked with ${PORTFOLIO_KNOWLEDGE.about.stats["Happy Clients"]} satisfied clients.`;
    }
  }
  
  // Check for specific tech mentions
  const allSkills = [
    ...PORTFOLIO_KNOWLEDGE.skills.categories.flatMap(cat => cat.skills),
    ...PORTFOLIO_KNOWLEDGE.skills.additional
  ];
  
  for (const skill of allSkills) {
    if (q.includes(skill.toLowerCase())) {
      // Helper function to provide context for specific skills
      const getSkillContext = (skill: string): string => {
        if (["LangChain", "OpenAI API", "Hugging Face Pipelines", "RAG Systems", "Prompt Engineering", "Vector Databases"].includes(skill)) {
          return "building AI and LLM-powered applications";
        } else if (["Python", "Flask", "FastAPI", "MySQL", "MongoDB", "Redis"].includes(skill)) {
          return "developing robust backend systems and APIs";
        } else if (["Docker", "Kubernetes", "AWS", "GCP", "Github", "Terraform"].includes(skill)) {
          return "deploying and managing scalable cloud infrastructure";
        } else {
          return "various projects in my portfolio";
        }
      };
      
      return `Yes, I have significant experience with ${skill}. It's one of the technologies I frequently use in my projects, particularly for ${getSkillContext(skill)}.`;
    }
  }
  
  // If no relevant information found
  const fallbackResponses = [
    "I'm not sure I have that specific information in my portfolio. Could you rephrase your question or ask about my skills, projects, or experience?",
    "That's an interesting question, but I don't have that information in my portfolio database. Feel free to ask about my technical skills, projects, or professional experience.",
    "I don't have that information readily available. Perhaps you'd like to know more about my technical expertise, projects, or professional background instead?",
    "I'm designed to share information about Muhammad's portfolio. I don't have that specific detail, but I'd be happy to discuss my skills, projects, or experience."
  ];
  
  return fallbackResponses[Math.floor(Math.random() * fallbackResponses.length)];
};

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Array<{id: number, text: string, isUser: boolean, timestamp: Date}>>([]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = () => {
    if (!input.trim() || isLoading) return;
    
    const userMessage = input.trim();
    const newMessage = {
      id: Date.now(),
      text: userMessage,
      isUser: true,
      timestamp: new Date()
    };
    
    setMessages(prev => [...prev, newMessage]);
    setInput("");
    setIsLoading(true);
    
    // Simulate thinking time
    setTimeout(() => {
      const botResponse = getResponse(userMessage);
      setMessages(prev => [...prev, {
        id: Date.now(),
        text: botResponse,
        isUser: false,
        timestamp: new Date()
      }]);
      setIsLoading(false);
    }, 1000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      {/* Chatbot Toggle Button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center"
        aria-label="Open chatbot"
      >
        <span className="text-lg font-bold">💬</span>
      </motion.button>

      {/* Chatbot Modal */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/50 flex items-end sm:items-center justify-end sm:justify-center p-4"
            onClick={() => setIsOpen(false)}
          >
            <motion.div
              initial={{ y: "100%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: "100%", opacity: 0 }}
              transition={{ type: "spring", damping: 25 }}
              className="w-full max-w-md h-[80vh] sm:h-[70vh] bg-card border border-border rounded-t-2xl sm:rounded-2xl shadow-2xl flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="flex items-center justify-between p-4 border-b border-border">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center">
                    <span className="text-white font-bold">🤖</span>
                  </div>
                  <div>
                    <h3 className="font-semibold">Portfolio Assistant</h3>
                    <p className="text-xs text-muted-foreground">Ask me about Muhammad's portfolio</p>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setIsOpen(false)}
                  className="h-8 w-8"
                >
                  <span className="text-lg">✕</span>
                </Button>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {messages.length === 0 && (
                  <div className="text-center py-8">
                    <div className="w-12 h-12 mx-auto text-muted-foreground mb-3 flex items-center justify-center">
                      <span className="text-2xl">🤖</span>
                    </div>
                    <p className="text-muted-foreground">
                      Hi! I'm here to help you learn about Muhammad's portfolio. 
                      Ask me about his skills, projects, experience, or contact information.
                    </p>
                  </div>
                )}
                
                {messages.map((message) => (
                  <motion.div
                    key={message.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`flex ${message.isUser ? "justify-end" : "justify-start"}`}
                  >
                    <div className={`flex gap-2 max-w-[80%] ${message.isUser ? "flex-row-reverse" : ""}`}>
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                        message.isUser 
                          ? "bg-primary text-primary-foreground" 
                          : "bg-muted text-muted-foreground"
                      }`}>
                        {message.isUser ? "👤" : "🤖"}
                      </div>
                      <div className={`rounded-2xl px-4 py-2 ${
                        message.isUser 
                          ? "bg-primary text-primary-foreground rounded-br-md" 
                          : "bg-muted text-foreground rounded-bl-md"
                      }`}>
                        <p className="text-sm">{message.text}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
                
                {isLoading && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex justify-start"
                  >
                    <div className="flex gap-2">
                      <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center">
                        <span>🤖</span>
                      </div>
                      <div className="bg-muted rounded-2xl rounded-bl-md px-4 py-2">
                        <div className="flex gap-1">
                          <div className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce"></div>
                          <div className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                          <div className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
                
                <div ref={messagesEndRef} />
              </div>

              {/* Input */}
              <div className="p-4 border-t border-border">
                <div className="flex gap-2">
                  <Input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleKeyPress}
                    placeholder="Ask about skills, projects, experience..."
                    className="flex-1"
                    disabled={isLoading}
                  />
                  <Button
                    onClick={handleSend}
                    disabled={!input.trim() || isLoading}
                    className="h-10 px-3"
                  >
                    <span className="text-lg">➤</span>
                  </Button>
                </div>
                <p className="text-xs text-muted-foreground mt-2 text-center">
                  I only answer questions about portfolio information
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}