"use client";

import React, { useState, useRef, useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useInView, AnimatePresence } from 'framer-motion';
import { Code2, Brain, Cloud, Smartphone, Server, Users, Zap, Database, Globe, Settings, Cpu, Shield } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

interface Service {
  id: string;
  title: string;
  description: string;
  icon: React.ElementType;
  price: string;
  features: string[];
  color: string;
  gradient: string;
}

const services: Service[] = [
  {
    id: 'fullstack',
    title: 'Full-Stack Development',
    description: 'Modern web applications with React, Next.js, Node.js, and TypeScript for scalable solutions.',
    icon: Code2,
    price: 'From $5,000',
    features: ['React & Next.js', 'TypeScript', 'Node.js Backend', 'Database Integration', 'API Development', 'Performance Optimization'],
    color: 'rgb(99, 102, 241)',
    gradient: 'linear-gradient(135deg, rgb(99, 102, 241), rgb(139, 92, 246))'
  },
  {
    id: 'ai-ml',
    title: 'AI/ML Solutions',
    description: 'Intelligent systems with TensorFlow, PyTorch, Computer Vision, and Natural Language Processing.',
    icon: Brain,
    price: 'From $8,000',
    features: ['Machine Learning', 'Computer Vision', 'NLP Processing', 'TensorFlow/PyTorch', 'Model Deployment', 'Data Analytics'],
    color: 'rgb(245, 158, 11)',
    gradient: 'linear-gradient(135deg, rgb(245, 158, 11), rgb(251, 191, 36))'
  },
  {
    id: 'architecture',
    title: 'System Architecture',
    description: 'Scalable cloud architecture with microservices, containerization, and performance optimization.',
    icon: Cloud,
    price: 'From $6,000',
    features: ['Cloud Architecture', 'Microservices', 'Load Balancing', 'Security Design', 'Performance Tuning', 'Scalability Planning'],
    color: 'rgb(16, 185, 129)',
    gradient: 'linear-gradient(135deg, rgb(16, 185, 129), rgb(6, 182, 212))'
  },
  {
    id: 'mobile',
    title: 'Mobile Development',
    description: 'Cross-platform mobile applications with React Native for iOS and Android deployment.',
    icon: Smartphone,
    price: 'From $4,500',
    features: ['React Native', 'Cross-Platform', 'Native Performance', 'App Store Deploy', 'Push Notifications', 'Offline Support'],
    color: 'rgb(239, 68, 68)',
    gradient: 'linear-gradient(135deg, rgb(239, 68, 68), rgb(251, 113, 133))'
  },
  {
    id: 'devops',
    title: 'DevOps & Automation',
    description: 'CI/CD pipelines, Docker containerization, and automated cloud deployment strategies.',
    icon: Server,
    price: 'From $3,500',
    features: ['CI/CD Pipelines', 'Docker Containers', 'Cloud Deployment', 'Monitoring Setup', 'Infrastructure as Code', 'Automated Testing'],
    color: 'rgb(139, 92, 246)',
    gradient: 'linear-gradient(135deg, rgb(139, 92, 246), rgb(168, 85, 247))'
  },
  {
    id: 'consulting',
    title: 'Technical Consulting',
    description: 'Expert code reviews, performance optimization, and technical architecture consultation.',
    icon: Users,
    price: 'From $2,000',
    features: ['Code Review', 'Performance Audit', 'Architecture Advice', 'Team Mentoring', 'Best Practices', 'Technology Selection'],
    color: 'rgb(6, 182, 212)',
    gradient: 'linear-gradient(135deg, rgb(6, 182, 212), rgb(14, 165, 233))'
  }
];

const floatingElements = [
  { icon: Zap, delay: 0, duration: 8 },
  { icon: Database, delay: 1, duration: 10 },
  { icon: Globe, delay: 2, duration: 9 },
  { icon: Settings, delay: 0.5, duration: 11 },
  { icon: Cpu, delay: 1.5, duration: 7 },
  { icon: Shield, delay: 2.5, duration: 12 }
];

const Particle: React.FC<{ delay: number }> = ({ delay }) => {
  return (
    <motion.div
      className="absolute w-1 h-1 bg-blue-400 rounded-full opacity-30"
      initial={{ x: 0, y: 0 }}
      animate={{
        x: Math.random() * 100,
        y: -20,
      }}
      transition={{
        duration: Math.random() * 10 + 10,
        delay,
        repeat: Infinity,
        ease: "linear"
      }}
    />
  );
};

const ServiceCard: React.FC<{ service: Service; index: number; selectedService: string | null; onSelect: (id: string) => void }> = ({ 
  service, 
  index, 
  selectedService, 
  onSelect 
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-300, 300], [15, -15]));
  const rotateY = useSpring(useTransform(mouseX, [-300, 300], [-15, 15]));

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    mouseX.set(event.clientX - centerX);
    mouseY.set(event.clientY - centerY);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const Icon = service.icon;
  const isSelected = selectedService === service.id;

  return (
    <motion.div
      ref={cardRef}
      className="relative group cursor-pointer"
      initial={{ opacity: 0, y: 50, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ 
        duration: 0.6, 
        delay: index * 0.1,
        type: "spring",
        stiffness: 100
      }}
      whileHover={{ z: 50 }}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d"
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={() => onSelect(service.id)}
    >
      {/* Holographic border effect */}
      <motion.div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: `conic-gradient(from 0deg, ${service.color}, transparent, ${service.color})`,
          padding: '2px'
        }}
        animate={{ rotate: 360 }}
        transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
      >
        <div className="w-full h-full bg-card rounded-2xl" />
      </motion.div>

      <Card className={`relative glass-effect border-0 h-full p-6 overflow-hidden transition-all duration-300 ${
        isSelected ? 'scale-105 shadow-2xl' : ''
      }`}>
        {/* Animated background particles */}
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 rounded-full opacity-20"
              style={{ backgroundColor: service.color }}
              animate={{
                x: [0, Math.random() * 300, 0],
                y: [0, Math.random() * 200, 0],
                scale: [1, Math.random() + 0.5, 1]
              }}
              transition={{
                duration: Math.random() * 5 + 5,
                repeat: Infinity,
                delay: i * 0.5
              }}
            />
          ))}
        </div>

        {/* Icon with orbital animation */}
        <div className="relative mb-6">
          <motion.div
            className="relative z-10 w-16 h-16 rounded-2xl glass-effect flex items-center justify-center group-hover:scale-110 transition-transform duration-300"
            style={{ backgroundColor: `${service.color}15` }}
            whileHover={{ 
              boxShadow: `0 0 20px ${service.color}40`,
            }}
          >
            <Icon className="w-8 h-8" style={{ color: service.color }} />
          </motion.div>
          
          {/* Orbital rings */}
          <motion.div
            className="absolute inset-0 border rounded-full opacity-20"
            style={{ borderColor: service.color }}
            animate={{ rotate: 360 }}
            transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          />
          <motion.div
            className="absolute inset-2 border rounded-full opacity-10"
            style={{ borderColor: service.color }}
            animate={{ rotate: -360 }}
            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          />
        </div>

        <motion.h3 
          className="text-xl font-bold mb-3 bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent"
          style={{
            backgroundImage: isSelected ? service.gradient : undefined
          }}
        >
          {service.title}
        </motion.h3>

        <p className="text-muted-foreground mb-4 text-sm leading-relaxed">
          {service.description}
        </p>

        {/* Features list */}
        <div className="space-y-2 mb-6">
          {service.features.map((feature, featureIndex) => (
            <motion.div
              key={feature}
              className="flex items-center gap-2 text-sm"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 + featureIndex * 0.05 }}
            >
              <motion.div
                className="w-1.5 h-1.5 rounded-full"
                style={{ backgroundColor: service.color }}
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ 
                  duration: 2, 
                  repeat: Infinity, 
                  delay: featureIndex * 0.2 
                }}
              />
              <span className="text-muted-foreground">{feature}</span>
            </motion.div>
          ))}
        </div>

        {/* Price with counter animation */}
        <motion.div
          className="flex items-center justify-between"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: index * 0.1 + 0.3 }}
        >
          <motion.span
            className="text-lg font-bold"
            style={{ color: service.color }}
            animate={{ 
              textShadow: [`0 0 5px ${service.color}40`, `0 0 10px ${service.color}60`, `0 0 5px ${service.color}40`] 
            }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            {service.price}
          </motion.span>
          
          <Button
            size="sm"
            className="magnetic"
            style={{ 
              background: service.gradient,
              border: 'none'
            }}
          >
            Get Started
          </Button>
        </motion.div>

        {/* Hover glow effect */}
        <motion.div
          className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-20 pointer-events-none"
          style={{ 
            background: `radial-gradient(circle at center, ${service.color}, transparent 70%)` 
          }}
          transition={{ duration: 0.3 }}
        />
      </Card>
    </motion.div>
  );
};

const ServicesSection: React.FC = () => {
  const [selectedService, setSelectedService] = useState<string | null>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section 
      ref={sectionRef}
      className="relative py-20 px-4 overflow-hidden"
      id="services"
    >
      {/* Animated particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <Particle key={i} delay={i * 0.2} />
        ))}
      </div>

      {/* Floating tech icons */}
      <div className="absolute inset-0 pointer-events-none">
        {floatingElements.map((element, index) => {
          const Icon = element.icon;
          return (
            <motion.div
              key={index}
              className="absolute opacity-10"
              style={{
                left: `${Math.random() * 80 + 10}%`,
                top: `${Math.random() * 80 + 10}%`
              }}
              animate={{
                y: [0, -30, 0],
                x: [0, Math.random() * 20 - 10, 0],
                rotate: [0, 360],
                scale: [1, 1.2, 1]
              }}
              transition={{
                duration: element.duration,
                delay: element.delay,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              <Icon className="w-8 h-8 text-primary" />
            </motion.div>
          );
        })}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <motion.h2 
            className="text-4xl md:text-5xl font-bold mb-6"
            style={{
              background: 'linear-gradient(135deg, #6366f1, #8b5cf6, #f59e0b)',
              backgroundClip: 'text',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}
          >
            Professional Services
          </motion.h2>
          
          <motion.p 
            className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Cutting-edge technology solutions designed to transform your business 
            with innovation, scalability, and performance at the core.
          </motion.p>
        </motion.div>

        {/* Services grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <AnimatePresence>
            {services.map((service, index) => (
              <ServiceCard
                key={service.id}
                service={service}
                index={index}
                selectedService={selectedService}
                onSelect={setSelectedService}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Enhanced CTA section */}
        <motion.div
          className="mt-20 text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <motion.div
            className="glass-effect rounded-3xl p-8 max-w-2xl mx-auto relative overflow-hidden"
            whileHover={{ scale: 1.02 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            {/* Animated gradient background */}
            <motion.div
              className="absolute inset-0 opacity-10"
              style={{
                background: 'linear-gradient(135deg, #6366f1, #8b5cf6, #f59e0b, #6366f1)',
                backgroundSize: '300% 300%'
              }}
              animate={{
                backgroundPosition: ['0% 50%', '100% 50%', '0% 50%']
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
                ease: "linear"
              }}
            />
            
            <div className="relative z-10">
              <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-primary via-purple-400 to-amber-400 bg-clip-text text-transparent">
                Ready to Transform Your Ideas?
              </h3>
              <p className="text-muted-foreground mb-6">
                Let's discuss how these services can elevate your project to the next level.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  size="lg" 
                  className="magnetic bg-gradient-to-r from-primary to-blue-600 hover:from-blue-600 hover:to-primary transition-all duration-300"
                >
                  Start Your Project
                </Button>
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="magnetic border-primary/30 hover:border-primary/60 hover:bg-primary/10 transition-all duration-300"
                >
                  Schedule Consultation
                </Button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesSection;