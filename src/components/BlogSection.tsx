"use client";

import { motion } from 'framer-motion';
import { Calendar, Clock, ArrowRight } from 'lucide-react';

interface BlogPost {
  id: number;
  title: string;
  date: string;
  readTime: string;
  excerpt: string;
  category: string;
  categoryColor: string;
}

const blogPosts: BlogPost[] = [
  {
    id: 1,
    title: "Building Interactive UIs with React Hooks",
    date: "Jan 15, 2024",
    readTime: "5 min read",
    excerpt: "Explore advanced React hooks patterns and best practices for building performant, interactive user interfaces that scale.",
    category: "React",
    categoryColor: "blue"
  },
  {
    id: 2,
    title: "Mastering Modern CSS Grid and Flexbox",
    date: "Jan 8, 2024",
    readTime: "7 min read",
    excerpt: "Deep dive into CSS Grid and Flexbox layouts with practical examples and real-world applications for responsive design.",
    category: "CSS",
    categoryColor: "emerald"
  },
  {
    id: 3,
    title: "Next.js 14 App Router: Complete Guide",
    date: "Dec 28, 2023",
    readTime: "12 min read",
    excerpt: "Comprehensive guide to Next.js 14 App Router, server components, and the latest features for building modern web applications.",
    category: "Next.js",
    categoryColor: "violet"
  },
  {
    id: 4,
    title: "TypeScript Advanced Patterns for React",
    date: "Dec 20, 2023",
    readTime: "8 min read",
    excerpt: "Learn advanced TypeScript patterns, utility types, and best practices for type-safe React development and better DX.",
    category: "TypeScript",
    categoryColor: "amber"
  }
];

const getCategoryColorClasses = (color: string) => {
  const colorMap = {
    blue: {
      bg: "bg-blue-500/10",
      border: "border-blue-500/30",
      text: "text-blue-400"
    },
    emerald: {
      bg: "bg-emerald-500/10",
      border: "border-emerald-500/30",
      text: "text-emerald-400"
    },
    violet: {
      bg: "bg-violet-500/10",
      border: "border-violet-500/30",
      text: "text-violet-400"
    },
    amber: {
      bg: "bg-amber-500/10",
      border: "border-amber-500/30",
      text: "text-amber-400"
    }
  };
  return colorMap[color as keyof typeof colorMap] || colorMap.blue;
};

export default function BlogSection() {
  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-foreground via-primary to-accent bg-clip-text text-transparent">
            Latest Blog Posts
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Insights, tutorials, and thoughts on modern web development, React, and emerging technologies.
          </p>
        </motion.div>

        {/* Blog Posts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {blogPosts.map((post, index) => {
            const categoryColors = getCategoryColorClasses(post.categoryColor);
            
            return (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ 
                  y: -8,
                  transition: { duration: 0.3, ease: "easeOut" }
                }}
                className="group relative"
              >
                <div className="glass-effect rounded-2xl p-8 h-full cursor-pointer transition-all duration-500 hover:shadow-2xl hover:shadow-primary/20 relative overflow-hidden">
                  {/* Hover glow effect */}
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl" />
                  
                  {/* Category Tag */}
                  <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border ${categoryColors.bg} ${categoryColors.border} ${categoryColors.text} mb-4`}>
                    {post.category}
                  </div>

                  {/* Post Content */}
                  <div className="relative z-10">
                    <h3 className="text-2xl font-bold mb-4 text-foreground group-hover:text-primary transition-colors duration-300">
                      {post.title}
                    </h3>

                    <p className="text-muted-foreground mb-6 leading-relaxed">
                      {post.excerpt}
                    </p>

                    {/* Meta Info */}
                    <div className="flex items-center gap-6 mb-6 text-sm text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        <span>{post.date}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4" />
                        <span>{post.readTime}</span>
                      </div>
                    </div>

                    {/* Read More Link */}
                    <motion.div
                      className="flex items-center gap-2 text-primary font-medium group-hover:gap-3 transition-all duration-300"
                      whileHover={{ x: 4 }}
                    >
                      <span>Read More</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                    </motion.div>
                  </div>

                  {/* Decorative gradient border */}
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/20 via-transparent to-accent/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" 
                       style={{ mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)', maskComposite: 'xor', WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)', WebkitMaskComposite: 'xor', padding: '2px' }} />
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* View All Posts CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center"
        >
          <motion.button
            whileHover={{ 
              scale: 1.05,
              boxShadow: "0 10px 40px rgba(99, 102, 241, 0.3)"
            }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-primary to-accent text-white font-semibold rounded-full shadow-lg hover:shadow-xl transition-all duration-300 group"
          >
            <span>View All Posts</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
          </motion.button>
        </motion.div>
      </div>

      {/* Background decorative elements */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-primary/10 rounded-full blur-3xl animate-pulse-glow" />
      <div className="absolute bottom-20 right-10 w-40 h-40 bg-accent/10 rounded-full blur-3xl animate-pulse-glow" style={{ animationDelay: "1s" }} />
    </section>
  );
}