"use client"

import { useState, useEffect, useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Download, Mail, Github, Linkedin, ExternalLink, MapPin, Coffee } from "lucide-react"
import { Badge } from "@/components/ui/badge"

interface HeroIntroProps {
  portraitUrl?: string
  className?: string
}

const roleTexts = [
  "Full‑Stack Developer",
  "Computer Science Graduate", 
  "Problem Solver",
  "Tech Enthusiast"
]

const stats = [
  { label: "Projects Completed", value: "12+", icon: <Coffee className="w-4 h-4" /> },
  { label: "Years Learning", value: "4Y", icon: <MapPin className="w-4 h-4" /> },
  { label: "Technologies Used", value: "15+", icon: <Github className="w-4 h-4" /> }
]

const techBadges = [
  "React", "TypeScript", "Next.js", "Node.js", "Python", 
  "PostgreSQL", "Git", "Tailwind CSS"
]

export default function HeroIntro({ portraitUrl, className }: HeroIntroProps) {
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0)
  const [isVisible, setIsVisible] = useState(false)
  const containerRef = useRef<HTMLElement>(null)
  
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 500], [0, -100])
  const opacity = useTransform(scrollY, [0, 300], [1, 0.8])

  useEffect(() => {
    setIsVisible(true)
    const interval = setInterval(() => {
      setCurrentRoleIndex((prev) => (prev + 1) % roleTexts.length)
    }, 3500)
    return () => clearInterval(interval)
  }, [])

  return (
    <motion.section
      ref={containerRef}
      className={`relative min-h-screen flex items-center justify-center ${className || ""}`}
      style={{ y, opacity }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      {/* Subtle background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-20 left-10 w-20 h-20 bg-primary/10 rounded-full blur-xl"
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3]
          }}
          transition={{ duration: 4, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-32 h-32 bg-accent/10 rounded-full blur-xl"
          animate={{ 
            scale: [1.2, 1, 1.2],
            opacity: [0.2, 0.5, 0.2]
          }}
          transition={{ duration: 5, repeat: Infinity, delay: 1 }}
        />
      </div>

      {/* Main content container */}
      <div className="glass-effect rounded-2xl border border-primary/20 p-8 md:p-12 max-w-6xl mx-4 relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Content */}
          <div className="space-y-8 text-center lg:text-left">
            <motion.div
              className="space-y-6"
              initial={{ opacity: 0, x: -30 }}
              animate={isVisible ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              {/* Status indicator */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-effect border border-green-500/30"
              >
                <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span className="text-sm text-green-400 font-medium">Available for opportunities</span>
              </motion.div>

              <div className="space-y-4">
                <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl font-bold leading-tight">
                  Muhammad Yasir
                  <br />
                  <span className="bg-gradient-to-r from-primary via-blue-400 to-accent bg-clip-text text-transparent">
                    Hassan
                  </span>
                </h1>
                
                <div className="space-y-3">
                  <p className="text-xl md:text-2xl text-muted-foreground">
                    Computer Science Graduate
                  </p>
                  
                  {/* Animated role display */}
                  <div className="h-10 flex items-center justify-center lg:justify-start">
                    <motion.div
                      key={currentRoleIndex}
                      className="text-lg md:text-xl font-semibold text-primary"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      transition={{ duration: 0.5 }}
                    >
                      {roleTexts[currentRoleIndex]}
                    </motion.div>
                  </div>
                </div>

                <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl">
                  Passionate about creating modern web applications with clean code and excellent user experiences. 
                  Always eager to learn new technologies and take on challenging projects.
                </p>
              </div>
            </motion.div>

            {/* Tech badges */}
            <motion.div
              className="flex flex-wrap gap-2 justify-center lg:justify-start"
              initial={{ opacity: 0, y: 20 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              {techBadges.map((tech, index) => (
                <motion.div
                  key={tech}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                >
                  <Badge 
                    variant="outline" 
                    className="glass-effect border-primary/30 text-primary hover:bg-primary/10"
                  >
                    {tech}
                  </Badge>
                </motion.div>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
              initial={{ opacity: 0, y: 30 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Button 
                  size="lg" 
                  className="bg-gradient-to-r from-primary to-blue-600 hover:from-primary/90 hover:to-blue-600/90 text-white font-medium px-8 py-3 rounded-xl shadow-lg"
                >
                  <Download className="w-5 h-5 mr-2" />
                  Download Resume
                </Button>
              </motion.div>
              
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Button 
                  variant="outline" 
                  size="lg"
                  className="glass-effect border-accent/50 hover:bg-accent/10 text-accent font-medium px-8 py-3 rounded-xl"
                >
                  <Mail className="w-5 h-5 mr-2" />
                  Get In Touch
                </Button>
              </motion.div>
            </motion.div>

            {/* Social links */}
            <motion.div
              className="flex gap-4 justify-center lg:justify-start"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
            >
              {[
                { icon: <Github className="w-5 h-5" />, href: "#", label: "GitHub", color: "hover:text-white" },
                { icon: <Linkedin className="w-5 h-5" />, href: "#", label: "LinkedIn", color: "hover:text-blue-400" },
                { icon: <ExternalLink className="w-5 h-5" />, href: "#", label: "Portfolio", color: "hover:text-primary" },
              ].map((social, index) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  className={`glass-effect p-3 rounded-lg border border-primary/20 hover:border-primary/40 text-muted-foreground ${social.color} transition-colors`}
                  aria-label={social.label}
                >
                  {social.icon}
                </motion.a>
              ))}
            </motion.div>
          </div>

          {/* Right Column - Profile & Stats */}
          <div className="space-y-8">
            {/* Profile Image */}
            <motion.div
              className="relative group"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isVisible ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
              whileHover={{ scale: 1.02 }}
            >
              <div className="glass-effect rounded-2xl p-6 border border-primary/30">
                <div className="aspect-square rounded-xl bg-gradient-to-br from-primary/20 via-blue-500/20 to-accent/20 border border-primary/30 flex items-center justify-center overflow-hidden">
                  {portraitUrl ? (
                    <img
                      src={portraitUrl}
                      alt="Muhammad Yasir Hassan"
                      className="w-full h-full object-cover rounded-xl"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-primary/40 via-blue-500/40 to-accent/40 rounded-xl flex items-center justify-center">
                      <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-3xl font-bold text-white">
                        YH
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </motion.div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 gap-4">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  className="glass-effect rounded-xl p-4 border border-primary/20 group hover:border-primary/40 transition-colors"
                  initial={{ opacity: 0, x: 30 }}
                  animate={isVisible ? { opacity: 1, x: 0 } : {}}
                  transition={{ 
                    duration: 0.5, 
                    delay: 0.6 + (index * 0.1)
                  }}
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="flex items-center gap-3">
                    <div className="text-primary p-2 rounded-lg bg-primary/10">
                      {stat.icon}
                    </div>
                    <div>
                      <div className="text-xl font-bold text-primary font-mono">
                        {stat.value}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {stat.label}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  )
}