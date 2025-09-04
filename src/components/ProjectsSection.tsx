"use client";

import { useState, useMemo, useCallback, useEffect, useRef } from "react";
import { Search, ExternalLink, Github, X, ChevronLeft, ChevronRight, Sparkles, Code, Brain, Wrench, Globe } from "lucide-react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { motion, AnimatePresence, useInView, useMotionValue, useSpring, useTransform } from "framer-motion";

type ProjectCategory = "All" | "Web" | "ML" | "Tools" | "Mobile";

interface Project {
  id: string;
  title: string;
  description: string;
  shortDescription: string;
  category: ProjectCategory;
  tags: string[];
  images: string[];
  techStack: string[];
  githubUrl?: string;
  liveUrl?: string;
  role: string;
  contribution: number;
  featured: boolean;
  year: number;
}

const sampleProjects: Project[] = [
  {
    id: "1",
    title: "NeuroVision AI Platform",
    description: "A cutting-edge AI-powered computer vision platform that revolutionizes medical imaging analysis. Built with state-of-the-art deep learning models, real-time processing capabilities, and an intuitive interface for medical professionals. Features include automated diagnosis assistance, 3D visualization, and comprehensive reporting systems.",
    shortDescription: "AI-powered medical imaging platform with real-time analysis",
    category: "ML",
    tags: ["PyTorch", "FastAPI", "React", "WebGL", "Docker"],
    images: ["/api/placeholder/800/500", "/api/placeholder/800/500", "/api/placeholder/800/500"],
    techStack: ["PyTorch", "FastAPI", "React", "TypeScript", "WebGL", "Docker", "Redis", "PostgreSQL"],
    githubUrl: "#",
    liveUrl: "#",
    role: "Lead ML Engineer & Full-Stack Developer",
    contribution: 90,
    featured: true,
    year: 2024
  },
  {
    id: "2",
    title: "Quantum Commerce Hub",
    description: "Next-generation e-commerce platform leveraging quantum-inspired algorithms for personalized shopping experiences. Features advanced recommendation engines, real-time inventory optimization, blockchain-based secure payments, and immersive AR product visualization. Built with modern microservices architecture for ultimate scalability.",
    shortDescription: "Next-gen e-commerce with quantum-inspired personalization",
    category: "Web",
    tags: ["Next.js", "GraphQL", "Prisma", "Stripe", "AR"],
    images: ["/api/placeholder/800/500", "/api/placeholder/800/500"],
    techStack: ["Next.js 14", "TypeScript", "GraphQL", "Prisma", "PostgreSQL", "Stripe API", "Three.js", "WebXR"],
    githubUrl: "#",
    liveUrl: "#",
    role: "Lead Full-Stack Architect",
    contribution: 85,
    featured: true,
    year: 2024
  },
  {
    id: "3",
    title: "DevFlow CLI Ecosystem",
    description: "Revolutionary command-line interface ecosystem designed to supercharge developer productivity. Features intelligent project scaffolding, automated deployment pipelines, advanced code analysis, performance monitoring, and seamless integration with popular cloud platforms and CI/CD tools.",
    shortDescription: "Revolutionary CLI ecosystem for developer productivity",
    category: "Tools",
    tags: ["Node.js", "Rust", "CLI", "Docker", "K8s"],
    images: ["/api/placeholder/800/500"],
    techStack: ["Node.js", "Rust", "TypeScript", "Docker", "Kubernetes", "GitHub Actions", "AWS CLI"],
    githubUrl: "#",
    role: "Core Systems Architect",
    contribution: 95,
    featured: false,
    year: 2023
  },
  {
    id: "4",
    title: "CyberGuard ML Security",
    description: "Advanced cybersecurity platform powered by machine learning for real-time threat detection and prevention. Incorporates behavioral analysis, anomaly detection, automated response systems, and comprehensive security dashboards. Features include zero-day exploit detection and adaptive security protocols.",
    shortDescription: "ML-powered cybersecurity platform with real-time threat detection",
    category: "ML",
    tags: ["Python", "TensorFlow", "Elasticsearch", "Grafana"],
    images: ["/api/placeholder/800/500", "/api/placeholder/800/500"],
    techStack: ["Python", "TensorFlow", "Elasticsearch", "Grafana", "Docker", "Kubernetes", "Redis"],
    githubUrl: "#",
    liveUrl: "#",
    role: "ML Security Engineer",
    contribution: 80,
    featured: true,
    year: 2023
  },
  {
    id: "5",
    title: "Holographic Portfolio Experience",
    description: "Immersive 3D portfolio website featuring holographic projections, interactive particle systems, and physics-based animations. Built with cutting-edge web technologies including WebGL shaders, spatial audio, and gesture recognition for a truly futuristic user experience.",
    shortDescription: "Immersive 3D portfolio with holographic projections",
    category: "Web",
    tags: ["Three.js", "WebGL", "GSAP", "Spatial Audio"],
    images: ["/api/placeholder/800/500", "/api/placeholder/800/500", "/api/placeholder/800/500"],
    techStack: ["Next.js", "Three.js", "WebGL", "GSAP", "Framer Motion", "Web Audio API", "WebXR"],
    githubUrl: "#",
    liveUrl: "#",
    role: "Creative Technologist",
    contribution: 100,
    featured: true,
    year: 2024
  },
  {
    id: "6",
    title: "Quantum Analytics Dashboard",
    description: "Ultra-advanced data visualization platform featuring real-time quantum computing simulations, interactive 4D data exploration, and AI-powered insights generation. Includes collaborative features, advanced filtering, and export capabilities for enterprise analytics applications.",
    shortDescription: "Advanced analytics platform with quantum computing integration",
    category: "Web",
    tags: ["React", "D3.js", "WebGL", "WebAssembly"],
    images: ["/api/placeholder/800/500"],
    techStack: ["React 18", "D3.js", "WebGL", "WebAssembly", "Python", "FastAPI", "Redis", "ClickHouse"],
    githubUrl: "#",
    liveUrl: "#",
    role: "Data Visualization Specialist",
    contribution: 75,
    featured: false,
    year: 2023
  },
  {
    id: "7",
    title: "Neural Mobile Assistant",
    description: "Revolutionary mobile application powered by on-device neural networks for real-time language processing, image recognition, and personalized assistance. Features include offline AI capabilities, privacy-first architecture, and seamless cross-platform synchronization.",
    shortDescription: "AI-powered mobile assistant with on-device neural networks",
    category: "Mobile",
    tags: ["React Native", "TensorFlow Lite", "Core ML"],
    images: ["/api/placeholder/800/500", "/api/placeholder/800/500"],
    techStack: ["React Native", "TensorFlow Lite", "Core ML", "TypeScript", "Realm", "Firebase"],
    githubUrl: "#",
    liveUrl: "#",
    role: "Mobile AI Engineer",
    contribution: 85,
    featured: true,
    year: 2024
  }
];

const categories: ProjectCategory[] = ["All", "Web", "ML", "Tools", "Mobile"];

const categoryIcons = {
  All: <Sparkles className="w-4 h-4" />,
  Web: <Globe className="w-4 h-4" />,
  ML: <Brain className="w-4 h-4" />,
  Tools: <Wrench className="w-4 h-4" />,
  Mobile: <Code className="w-4 h-4" />
}

interface ProjectsSectionProps {
  className?: string;
}

export default function ProjectsSection({ className }: ProjectsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(6);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, threshold: 0.1 });

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothMouseX = useSpring(mouseX, { damping: 50, stiffness: 300 });
  const smoothMouseY = useSpring(mouseY, { damping: 50, stiffness: 300 });

  // Sort projects by featured first, then by year
  const sortedProjects = useMemo(() => {
    return [...sampleProjects].sort((a, b) => {
      if (a.featured && !b.featured) return -1;
      if (!a.featured && b.featured) return 1;
      return b.year - a.year;
    });
  }, []);

  const filteredProjects = useMemo(() => {
    return sortedProjects.filter(project => {
      const matchesCategory = selectedCategory === "All" || project.category === selectedCategory;
      const matchesSearch = searchQuery === "" || 
        project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
      
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery, sortedProjects]);

  const visibleProjects = filteredProjects.slice(0, visibleCount);
  const hasMore = visibleCount < filteredProjects.length;

  // Mouse tracking for interactive effects
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (sectionRef.current) {
        const rect = sectionRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        setMousePosition({ x, y });
        mouseX.set(x);
        mouseY.set(y);
      }
    };

    const section = sectionRef.current;
    if (section) {
      section.addEventListener('mousemove', handleMouseMove);
      return () => section.removeEventListener('mousemove', handleMouseMove);
    }
  }, [mouseX, mouseY]);

  const handleLoadMore = useCallback(() => {
    setVisibleCount(prev => Math.min(prev + 6, filteredProjects.length));
  }, [filteredProjects.length]);

  const handleProjectClick = useCallback((project: Project) => {
    setSelectedProject(project);
    setCurrentImageIndex(0);
  }, []);

  const handleCloseModal = useCallback(() => {
    setSelectedProject(null);
    setCurrentImageIndex(0);
  }, []);

  const handlePrevImage = useCallback(() => {
    if (selectedProject) {
      setCurrentImageIndex(prev => 
        prev === 0 ? selectedProject.images.length - 1 : prev - 1
      );
    }
  }, [selectedProject]);

  const handleNextImage = useCallback(() => {
    if (selectedProject) {
      setCurrentImageIndex(prev => 
        prev === selectedProject.images.length - 1 ? 0 : prev + 1
      );
    }
  }, [selectedProject]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedProject) {
        if (e.key === "ArrowLeft") {
          e.preventDefault();
          handlePrevImage();
        } else if (e.key === "ArrowRight") {
          e.preventDefault();
          handleNextImage();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedProject, handlePrevImage, handleNextImage]);

  useEffect(() => {
    setVisibleCount(6);
  }, [selectedCategory, searchQuery]);

  return (
    <section ref={sectionRef} className={`relative overflow-hidden ${className}`}>
      {/* Interactive mouse glow */}
      <motion.div
        className="absolute w-96 h-96 rounded-full bg-gradient-radial from-accent/10 via-primary/5 to-transparent pointer-events-none blur-3xl"
        style={{
          x: useTransform(smoothMouseX, (x) => x - 192),
          y: useTransform(smoothMouseY, (y) => y - 192),
        }}
      />

      {/* Floating geometric elements */}
      {Array.from({ length: 12 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute pointer-events-none"
          style={{
            left: `${5 + i * 8}%`,
            top: `${10 + (i % 4) * 25}%`,
            width: 20 + (i % 3) * 15,
            height: 20 + (i % 3) * 15,
          }}
          animate={{
            y: [0, -30, 0],
            rotate: [0, 180, 360],
            scale: [1, 1.3, 1],
            opacity: [0.1, 0.3, 0.1],
          }}
          transition={{
            duration: 8 + i,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.3
          }}
        >
          <div className="w-full h-full bg-gradient-to-br from-primary/20 to-accent/20 rounded-lg backdrop-blur-sm border border-primary/20" />
        </motion.div>
      ))}

      <div className="glass-effect rounded-3xl border border-primary/20 p-8 md:p-12 relative">
        {/* Matrix background */}
        <div className="absolute inset-0 opacity-5 pointer-events-none cyber-grid rounded-3xl" />

        {/* Header with enhanced animations */}
        <motion.div
          className="mb-12 space-y-8 relative z-10"
          initial={{ opacity: 0, y: -30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: -30 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="text-center space-y-6">
            <div className="flex items-center justify-center gap-4 mb-6">
              <motion.div
                animate={{ 
                  rotate: [0, 360],
                  scale: [1, 1.2, 1]
                }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                className="w-12 h-12 rounded-2xl bg-gradient-to-br from-accent to-orange-500 flex items-center justify-center"
              >
                <Sparkles className="w-6 h-6 text-white" />
              </motion.div>
              <h2 className="font-serif text-4xl md:text-5xl font-bold bg-gradient-to-r from-accent via-orange-400 to-primary bg-clip-text text-transparent">
                Featured Projects
              </h2>
            </div>
            
            <motion.p 
              className="text-muted-foreground max-w-3xl mx-auto text-lg leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              A showcase of cutting-edge projects demonstrating expertise in 
              <span className="text-primary font-semibold"> full-stack development</span>, 
              <span className="text-purple-400 font-semibold"> machine learning</span>, and 
              <span className="text-accent font-semibold"> creative technology</span>.
            </motion.p>
          </div>

          {/* Enhanced filters */}
          <motion.div
            className="flex flex-col sm:flex-row gap-6 items-center justify-between"
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            {/* Category Filter with enhanced styling */}
            <div className="glass-effect rounded-2xl p-2 border border-primary/20 relative overflow-hidden">
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-primary/5 via-purple-500/5 to-accent/5"
                animate={{
                  background: [
                    "linear-gradient(90deg, rgba(99,102,241,0.05) 0%, rgba(139,92,246,0.05) 50%, rgba(245,158,11,0.05) 100%)",
                    "linear-gradient(90deg, rgba(245,158,11,0.05) 0%, rgba(99,102,241,0.05) 50%, rgba(139,92,246,0.05) 100%)"
                  ]
                }}
                transition={{ duration: 4, repeat: Infinity }}
              />
              
              <div className="flex relative z-10">
                {categories.map((category) => (
                  <motion.button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className="relative px-6 py-3 text-sm font-medium rounded-xl transition-all duration-300"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    {selectedCategory === category && (
                      <motion.div
                        layoutId="activeCategory"
                        className="absolute inset-0 bg-gradient-to-r from-primary/20 to-purple-500/20 rounded-xl border border-primary/30"
                        initial={false}
                        transition={{ type: "spring", stiffness: 500, damping: 30 }}
                      />
                    )}
                    <span className={`relative z-10 flex items-center gap-2 ${
                      selectedCategory === category
                        ? "text-primary font-semibold"
                        : "text-muted-foreground hover:text-foreground"
                    }`}>
                      <motion.div
                        animate={{ rotate: selectedCategory === category ? 360 : 0 }}
                        transition={{ duration: 0.5 }}
                      >
                        {categoryIcons[category]}
                      </motion.div>
                      {category}
                    </span>
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Enhanced Search Input */}
            <div className="relative w-full sm:w-80">
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-primary/20 to-accent/20 rounded-2xl blur opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                animate={{ 
                  scale: [1, 1.02, 1],
                  opacity: [0.5, 0.8, 0.5]
                }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <div className="relative">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5 z-10" />
                <Input
                  placeholder="Search projects & technologies..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-12 pr-4 py-3 glass-effect border-primary/20 rounded-2xl focus:border-primary/40 focus:ring-primary/20 text-foreground placeholder:text-muted-foreground"
                />
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Enhanced Projects Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${selectedCategory}-${searchQuery}`}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -40 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12 relative z-10"
          >
            {visibleProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 50, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ 
                  duration: 0.6, 
                  delay: index * 0.15,
                  type: "spring",
                  stiffness: 100
                }}
                whileHover={{ 
                  y: -10,
                  scale: 1.02,
                  rotateX: 5,
                  rotateY: 5
                }}
                className="group relative glass-effect rounded-2xl border border-primary/20 overflow-hidden cursor-pointer transform-3d magnetic"
                onClick={() => handleProjectClick(project)}
              >
                {/* Featured badge */}
                {project.featured && (
                  <motion.div
                    className="absolute top-4 left-4 z-30"
                    animate={{ 
                      scale: [1, 1.1, 1],
                      rotate: [0, 5, -5, 0]
                    }}
                    transition={{ duration: 3, repeat: Infinity }}
                  >
                    <Badge className="bg-gradient-to-r from-accent to-orange-500 text-white border-0 font-semibold shadow-lg">
                      <Sparkles className="w-3 h-3 mr-1" />
                      Featured
                    </Badge>
                  </motion.div>
                )}

                {/* Year badge */}
                <div className="absolute top-4 right-4 z-30">
                  <Badge variant="outline" className="glass-effect border-primary/30 text-primary font-mono">
                    {project.year}
                  </Badge>
                </div>

                {/* Enhanced Project Image */}
                <div className="relative aspect-video overflow-hidden">
                  <motion.img
                    src={project.images[0]}
                    alt={project.title}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                  />
                  
                  {/* Gradient overlay with enhanced animations */}
                  <motion.div 
                    className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    initial={false}
                  />

                  {/* Floating action buttons */}
                  <motion.div
                    className="absolute inset-0 flex items-center justify-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    initial={{ scale: 0.8 }}
                    whileHover={{ scale: 1 }}
                  >
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <Button
                        size="sm"
                        className="glass-effect bg-background/90 text-foreground hover:bg-background border border-primary/30 hover:border-primary/60 shadow-xl"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleProjectClick(project);
                        }}
                      >
                        <Sparkles className="w-4 h-4 mr-2" />
                        View Details
                      </Button>
                    </motion.div>
                    
                    {project.liveUrl && (
                      <motion.div
                        whileHover={{ scale: 1.1, rotate: -5 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        <Button
                          size="sm"
                          variant="outline"
                          className="glass-effect bg-primary/10 border-primary/30 text-primary hover:bg-primary/20 shadow-xl"
                          onClick={(e) => {
                            e.stopPropagation();
                            window.open(project.liveUrl, '_blank');
                          }}
                        >
                          <ExternalLink className="w-4 h-4 mr-2" />
                          Live Demo
                        </Button>
                      </motion.div>
                    )}
                  </motion.div>
                </div>

                {/* Enhanced Project Info */}
                <div className="p-6 space-y-4">
                  <motion.h3 
                    className="font-serif font-bold text-xl group-hover:text-primary transition-colors duration-300 line-clamp-2"
                    animate={{ 
                      backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"]
                    }}
                    transition={{ duration: 3, repeat: Infinity }}
                  >
                    {project.title}
                  </motion.h3>
                  
                  <p className="text-muted-foreground text-sm leading-relaxed line-clamp-2">
                    {project.shortDescription}
                  </p>
                  
                  {/* Role and contribution */}
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-primary font-medium">{project.role}</span>
                    <span className="text-accent font-mono">{project.contribution}% contribution</span>
                  </div>

                  {/* Enhanced Tags */}
                  <div className="flex flex-wrap gap-2">
                    {project.tags.slice(0, 3).map((tag, tagIndex) => (
                      <motion.div
                        key={tag}
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.1 + tagIndex * 0.05 }}
                        whileHover={{ scale: 1.1 }}
                      >
                        <Badge 
                          variant="secondary" 
                          className="text-xs glass-effect border-primary/20 hover:border-primary/40 transition-colors"
                        >
                          {tag}
                        </Badge>
                      </motion.div>
                    ))}
                    {project.tags.length > 3 && (
                      <Badge 
                        variant="outline" 
                        className="text-xs text-muted-foreground border-muted-foreground/30"
                      >
                        +{project.tags.length - 3}
                      </Badge>
                    )}
                  </div>
                </div>

                {/* Animated border glow on hover */}
                <div className="absolute inset-0 rounded-2xl border-2 border-primary/0 group-hover:border-primary/30 transition-all duration-500" />
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Enhanced Load More Button */}
        {hasMore && (
          <motion.div
            className="text-center relative z-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                onClick={handleLoadMore}
                className="glass-effect bg-gradient-to-r from-primary/20 to-accent/20 border border-primary/30 hover:border-primary/50 text-foreground hover:bg-primary/10 px-8 py-3 rounded-2xl font-medium shadow-xl"
              >
                <motion.div
                  animate={{ rotate: [0, 360] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  className="mr-2"
                >
                  <Sparkles className="w-4 h-4" />
                </motion.div>
                Load More Projects
              </Button>
            </motion.div>
          </motion.div>
        )}
      </div>

      {/* Enhanced Project Detail Modal */}
      <Dialog open={!!selectedProject} onOpenChange={handleCloseModal}>
        <DialogContent className="max-w-6xl max-h-[95vh] overflow-y-auto glass-effect border-primary/20 rounded-3xl">
          {selectedProject && (
            <>
              <DialogTitle className="sr-only">{selectedProject.title}</DialogTitle>
              
              {/* Enhanced Modal Content */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
                className="space-y-8"
              >
                {/* Modal Header */}
                <div className="flex items-start justify-between">
                  <div className="space-y-2">
                    <h2 className="font-serif text-3xl font-bold bg-gradient-to-r from-primary via-purple-400 to-accent bg-clip-text text-transparent">
                      {selectedProject.title}
                    </h2>
                    <p className="text-muted-foreground font-medium">{selectedProject.role}</p>
                    <div className="flex items-center gap-4">
                      <Badge className="bg-gradient-to-r from-accent to-orange-500 text-white">
                        {selectedProject.year}
                      </Badge>
                      {selectedProject.featured && (
                        <Badge className="bg-gradient-to-r from-primary to-purple-500 text-white">
                          <Sparkles className="w-3 h-3 mr-1" />
                          Featured Project
                        </Badge>
                      )}
                    </div>
                  </div>
                  
                  <motion.div whileHover={{ scale: 1.1, rotate: 90 }} whileTap={{ scale: 0.9 }}>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={handleCloseModal}
                      className="glass-effect hover:bg-secondary/50 rounded-xl"
                    >
                      <X className="w-5 h-5" />
                    </Button>
                  </motion.div>
                </div>

                {/* Enhanced Image Carousel */}
                {selectedProject.images.length > 0 && (
                  <div className="relative group">
                    <div className="aspect-video rounded-2xl overflow-hidden glass-effect border border-primary/20">
                      <motion.img
                        key={currentImageIndex}
                        src={selectedProject.images[currentImageIndex]}
                        alt={`${selectedProject.title} screenshot ${currentImageIndex + 1}`}
                        className="w-full h-full object-cover"
                        initial={{ opacity: 0, scale: 1.1 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.3 }}
                      />
                    </div>
                    
                    {selectedProject.images.length > 1 && (
                      <>
                        <motion.button
                          onClick={handlePrevImage}
                          className="absolute left-4 top-1/2 -translate-y-1/2 glass-effect hover:bg-background/90 rounded-full p-3 backdrop-blur-sm transition-colors opacity-0 group-hover:opacity-100"
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          aria-label="Previous image"
                        >
                          <ChevronLeft className="w-6 h-6" />
                        </motion.button>
                        
                        <motion.button
                          onClick={handleNextImage}
                          className="absolute right-4 top-1/2 -translate-y-1/2 glass-effect hover:bg-background/90 rounded-full p-3 backdrop-blur-sm transition-colors opacity-0 group-hover:opacity-100"
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          aria-label="Next image"
                        >
                          <ChevronRight className="w-6 h-6" />
                        </motion.button>

                        {/* Enhanced Image Indicators */}
                        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                          {selectedProject.images.map((_, index) => (
                            <motion.button
                              key={index}
                              onClick={() => setCurrentImageIndex(index)}
                              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                                index === currentImageIndex 
                                  ? "bg-primary shadow-lg shadow-primary/50" 
                                  : "bg-background/60 hover:bg-primary/60"
                              }`}
                              whileHover={{ scale: 1.2 }}
                              whileTap={{ scale: 0.9 }}
                              aria-label={`Go to image ${index + 1}`}
                            />
                          ))}
                        </div>
                      </>
                    )}
                  </div>
                )}

                <div className="grid lg:grid-cols-2 gap-8">
                  {/* Project Description */}
                  <div className="space-y-6">
                    <div>
                      <h3 className="font-semibold text-xl mb-3 flex items-center gap-2">
                        <Brain className="w-5 h-5 text-primary" />
                        Project Overview
                      </h3>
                      <p className="text-muted-foreground leading-relaxed">
                        {selectedProject.description}
                      </p>
                    </div>

                    {/* Enhanced Contribution Progress */}
                    <div className="glass-effect p-6 rounded-2xl border border-primary/20">
                      <div className="flex items-center justify-between mb-3">
                        <span className="font-semibold flex items-center gap-2">
                          <Sparkles className="w-4 h-4 text-accent" />
                          My Contribution
                        </span>
                        <span className="text-xl font-mono text-primary font-bold">
                          {selectedProject.contribution}%
                        </span>
                      </div>
                      <div className="w-full bg-muted/30 rounded-full h-3 overflow-hidden">
                        <motion.div
                          className="bg-gradient-to-r from-primary via-purple-500 to-accent h-3 rounded-full"
                          initial={{ width: 0 }}
                          animate={{ width: `${selectedProject.contribution}%` }}
                          transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 }}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-6">
                    {/* Tech Stack */}
                    <div>
                      <h3 className="font-semibold text-xl mb-4 flex items-center gap-2">
                        <Code className="w-5 h-5 text-accent" />
                        Technology Stack
                      </h3>
                      <div className="grid grid-cols-2 gap-2">
                        {selectedProject.techStack.map((tech, index) => (
                          <motion.div
                            key={tech}
                            initial={{ opacity: 0, scale: 0 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.05 }}
                            whileHover={{ scale: 1.05 }}
                          >
                            <Badge 
                              variant="secondary"
                              className="w-full justify-center glass-effect border-primary/20 hover:border-primary/40 transition-colors"
                            >
                              {tech}
                            </Badge>
                          </motion.div>
                        ))}
                      </div>
                    </div>

                    {/* Action Links */}
                    <div className="flex flex-col gap-3">
                      {selectedProject.githubUrl && (
                        <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                          <Button 
                            variant="outline" 
                            className="w-full glass-effect border-primary/30 hover:border-primary/60 hover:bg-primary/10"
                            asChild
                          >
                            <a href={selectedProject.githubUrl} target="_blank" rel="noopener noreferrer">
                              <Github className="w-4 h-4 mr-2" />
                              View Source Code
                            </a>
                          </Button>
                        </motion.div>
                      )}
                      
                      {selectedProject.liveUrl && (
                        <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                          <Button 
                            className="w-full bg-gradient-to-r from-primary to-purple-600 hover:from-primary/80 hover:to-purple-600/80 text-white shadow-lg"
                            asChild
                          >
                            <a href={selectedProject.liveUrl} target="_blank" rel="noopener noreferrer">
                              <ExternalLink className="w-4 h-4 mr-2" />
                              Launch Live Demo
                            </a>
                          </Button>
                        </motion.div>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}