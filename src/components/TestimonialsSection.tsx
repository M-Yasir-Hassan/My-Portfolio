"use client";

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: "Sarah Johnson",
    company: "TechCorp",
    role: "CTO",
    rating: 5,
    text: "Muhammad delivered exceptional frontend work that exceeded our expectations. His attention to detail and ability to translate complex requirements into intuitive user interfaces is remarkable. The project was completed on time and within budget."
  },
  {
    id: 2,
    name: "Alex Rodriguez",
    company: "StartupX",
    role: "Product Manager",
    rating: 5,
    text: "Working with Muhammad was a game-changer for our startup. His React expertise and modern development practices helped us launch our MVP faster than anticipated. The code quality and performance optimizations were outstanding."
  },
  {
    id: 3,
    name: "Emma Chen",
    company: "DesignStudio",
    role: "Creative Director",
    rating: 5,
    text: "Muhammad has an incredible ability to bring designs to life with pixel-perfect precision. His collaboration skills and technical expertise made our design-to-development process seamless. Highly recommended for any frontend project."
  },
  {
    id: 4,
    name: "David Miller",
    company: "E-commerce Plus",
    role: "CEO",
    rating: 5,
    text: "The e-commerce platform Muhammad developed for us has significantly improved our conversion rates. His understanding of user experience and performance optimization resulted in a solution that drives real business results."
  }
];

export default function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const nextTestimonial = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    setTimeout(() => setIsAnimating(false), 500);
  };

  const prevTestimonial = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
    setTimeout(() => setIsAnimating(false), 500);
  };

  const goToTestimonial = (index: number) => {
    if (isAnimating || index === currentIndex) return;
    setIsAnimating(true);
    setCurrentIndex(index);
    setTimeout(() => setIsAnimating(false), 500);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') prevTestimonial();
      if (e.key === 'ArrowRight') nextTestimonial();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isAnimating]);

  const StarRating = ({ rating }: { rating: number }) => (
    <div className="flex gap-1">
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          className={`w-5 h-5 ${
            i < rating ? 'text-accent fill-accent' : 'text-muted-foreground'
          }`}
        />
      ))}
    </div>
  );

  const ParticleEffect = () => (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {[...Array(20)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-primary/20 rounded-full"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{
            y: [0, -100, 0],
            opacity: [0, 1, 0],
            scale: [0, 1, 0],
          }}
          transition={{
            duration: 4 + Math.random() * 2,
            repeat: Infinity,
            delay: Math.random() * 2,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );

  return (
    <section className="py-24 px-4 relative overflow-hidden">
      <ParticleEffect />
      
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6">
            <span className="bg-gradient-to-r from-foreground via-primary to-accent bg-clip-text text-transparent">
              Client Testimonials
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            What clients say about working with me
          </p>
        </motion.div>

        {/* Desktop Layout with Background Cards */}
        <div className="hidden lg:block relative">
          <div className="flex justify-center items-center gap-8">
            {/* Background Cards */}
            {testimonials.map((testimonial, index) => {
              const offset = index - currentIndex;
              const isActive = index === currentIndex;
              
              return (
                <motion.div
                  key={testimonial.id}
                  className={`glass-effect rounded-2xl p-8 cursor-pointer transition-all duration-500 ${
                    isActive ? 'w-96 z-10' : 'w-80 opacity-50 scale-95'
                  }`}
                  style={{
                    transform: `translateX(${offset * 100}px) ${isActive ? 'scale(1.05)' : 'scale(0.95)'}`,
                  }}
                  whileHover={!isActive ? { scale: 0.98, opacity: 0.7 } : {}}
                  onClick={() => goToTestimonial(index)}
                >
                  <div className="space-y-4">
                    <StarRating rating={testimonial.rating} />
                    
                    <blockquote className="text-foreground leading-relaxed">
                      "{testimonial.text}"
                    </blockquote>
                    
                    <div className="flex items-center gap-4 pt-4 border-t border-border/50">
                      <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center">
                        <span className="text-primary-foreground font-semibold text-lg">
                          {testimonial.name.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground">{testimonial.name}</h4>
                        <p className="text-sm text-muted-foreground">
                          {testimonial.role} at {testimonial.company}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={prevTestimonial}
            disabled={isAnimating}
            className="absolute left-4 top-1/2 -translate-y-1/2 glass-effect rounded-full p-4 hover:bg-primary/20 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed group"
          >
            <ChevronLeft className="w-6 h-6 text-foreground group-hover:text-primary transition-colors" />
          </button>

          <button
            onClick={nextTestimonial}
            disabled={isAnimating}
            className="absolute right-4 top-1/2 -translate-y-1/2 glass-effect rounded-full p-4 hover:bg-primary/20 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed group"
          >
            <ChevronRight className="w-6 h-6 text-foreground group-hover:text-primary transition-colors" />
          </button>
        </div>

        {/* Mobile Layout */}
        <div className="lg:hidden">
          <div className="relative overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className="glass-effect rounded-2xl p-6 mx-4"
              >
                <div className="space-y-4">
                  <StarRating rating={testimonials[currentIndex].rating} />
                  
                  <blockquote className="text-foreground leading-relaxed text-lg">
                    "{testimonials[currentIndex].text}"
                  </blockquote>
                  
                  <div className="flex items-center gap-4 pt-4 border-t border-border/50">
                    <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center">
                      <span className="text-primary-foreground font-semibold text-lg">
                        {testimonials[currentIndex].name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-foreground">{testimonials[currentIndex].name}</h4>
                      <p className="text-sm text-muted-foreground">
                        {testimonials[currentIndex].role} at {testimonials[currentIndex].company}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Mobile Navigation */}
            <div className="flex justify-between items-center mt-6 px-4">
              <button
                onClick={prevTestimonial}
                disabled={isAnimating}
                className="glass-effect rounded-full p-3 hover:bg-primary/20 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ChevronLeft className="w-5 h-5 text-foreground" />
              </button>

              <div className="flex gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => goToTestimonial(index)}
                    className={`w-3 h-3 rounded-full transition-all duration-300 ${
                      index === currentIndex
                        ? 'bg-primary scale-110'
                        : 'bg-muted-foreground/30 hover:bg-muted-foreground/50'
                    }`}
                  />
                ))}
              </div>

              <button
                onClick={nextTestimonial}
                disabled={isAnimating}
                className="glass-effect rounded-full p-3 hover:bg-primary/20 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ChevronRight className="w-5 h-5 text-foreground" />
              </button>
            </div>
          </div>
        </div>

        {/* Desktop Navigation Dots */}
        <div className="hidden lg:flex justify-center gap-3 mt-12">
          {testimonials.map((_, index) => (
            <button
              key={index}
              onClick={() => goToTestimonial(index)}
              className={`w-4 h-4 rounded-full transition-all duration-300 ${
                index === currentIndex
                  ? 'bg-primary scale-110 shadow-lg shadow-primary/50'
                  : 'bg-muted-foreground/30 hover:bg-muted-foreground/50 hover:scale-105'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}