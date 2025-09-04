"use client"

import { useState, useRef, useEffect } from 'react'
import { motion, useInView } from 'framer-motion'
import { ChevronDown, ExternalLink, GraduationCap, Sparkles, Code, BookOpen, Zap, Globe } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible'

interface TechSkill {
  name: string
  proficiency: 'learning' | 'comfortable' | 'proficient' | 'experienced'
  experience: string
  category: string
  icon: React.ReactNode
}

interface AboutSectionProps {
  className?: string
}

const techSkills: TechSkill[] = [
  { name: 'JavaScript', proficiency: 'experienced', experience: '3+ years of web development and projects', category: 'frontend', icon: <Code className="w-3 h-3" /> },
  { name: 'React', proficiency: 'proficient', experience: '2+ years building modern web applications', category: 'frontend', icon: <Code className="w-3 h-3" /> },
  { name: 'TypeScript', proficiency: 'comfortable', experience: '1+ year adding type safety to projects', category: 'frontend', icon: <Zap className="w-3 h-3" /> },
  { name: 'Next.js', proficiency: 'comfortable', experience: '8+ months with full-stack applications', category: 'frontend', icon: <Zap className="w-3 h-3" /> },
  { name: 'Node.js', proficiency: 'proficient', experience: '1.5+ years building backend services', category: 'backend', icon: <Globe className="w-3 h-3" /> },
  { name: 'Python', proficiency: 'proficient', experience: '2+ years for automation and web development', category: 'backend', icon: <BookOpen className="w-3 h-3" /> },
  { name: 'PostgreSQL', proficiency: 'comfortable', experience: '1+ year working with relational databases', category: 'database', icon: <Globe className="w-3 h-3" /> },
  { name: 'Git', proficiency: 'proficient', experience: '2+ years with version control and collaboration', category: 'tools', icon: <Zap className="w-3 h-3" /> },
  { name: 'Docker', proficiency: 'learning', experience: '6+ months with containerization basics', category: 'tools', icon: <Zap className="w-3 h-3" /> },
  { name: 'AWS', proficiency: 'learning', experience: '4+ months exploring cloud services', category: 'cloud', icon: <Globe className="w-3 h-3" /> }
]

const proficiencyColors = {
  learning: { bg: 'bg-orange-500/10', text: 'text-orange-400', border: 'border-orange-500/30' },
  comfortable: { bg: 'bg-blue-500/10', text: 'text-blue-400', border: 'border-blue-500/30' },
  proficient: { bg: 'bg-primary/10', text: 'text-primary', border: 'border-primary/30' },
  experienced: { bg: 'bg-accent/10', text: 'text-accent', border: 'border-accent/30' }
}

const categoryColors = {
  frontend: 'from-blue-500/20 to-cyan-500/20',
  backend: 'from-green-500/20 to-emerald-500/20',
  database: 'from-purple-500/20 to-violet-500/20',
  tools: 'from-orange-500/20 to-red-500/20',
  cloud: 'from-pink-500/20 to-rose-500/20'
}

export default function AboutSection({ className }: AboutSectionProps) {
  const [isEducationOpen, setIsEducationOpen] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)
  const isInView = useInView(sectionRef, { once: true, threshold: 0.1 })

  return (
    <motion.section
      ref={sectionRef}
      className={`relative overflow-hidden ${className}`}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      {/* Subtle background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute top-1/4 left-1/4 w-32 h-32 bg-primary/5 rounded-full blur-2xl"
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 6, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-24 h-24 bg-accent/5 rounded-full blur-2xl"
          animate={{ scale: [1.2, 1, 1.2], opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 8, repeat: Infinity, delay: 2 }}
        />
      </div>

      <div className="glass-effect rounded-2xl border border-primary/20 p-8 md:p-12 relative">
        <div className="grid gap-12 lg:grid-cols-2 relative z-10">
          {/* Left Column - Bio and Education */}
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="space-y-6">
                <div className="flex items-center gap-3 mb-6">
                  <motion.div
                    animate={{ rotate: [0, 360] }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-blue-600 flex items-center justify-center"
                  >
                    <Sparkles className="w-5 h-5 text-white" />
                  </motion.div>
                  <h2 className="font-serif text-3xl font-bold bg-gradient-to-r from-primary via-blue-400 to-accent bg-clip-text text-transparent">
                    About Me
                  </h2>
                </div>

                <motion.div
                  className="space-y-4"
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                >
                  <p className="text-muted-foreground leading-relaxed text-lg">
                    I'm a recent <span className="text-primary font-semibold">Computer Science graduate</span> with a passion for 
                    building web applications that solve real problems. I enjoy the challenge of turning ideas into functional, 
                    user-friendly solutions.
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    My journey started with curiosity about how websites work, and has grown into a love for 
                    <span className="text-accent font-semibold"> clean code</span>, 
                    <span className="text-blue-400 font-semibold"> modern frameworks</span>, and 
                    continuous learning. I'm always excited to take on new challenges and expand my skillset.
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    When I'm not coding, you'll find me exploring new technologies, contributing to open source projects, 
                    or working on personal projects that interest me.
                  </p>
                </motion.div>
              </div>

              {/* Education Section */}
              <motion.div
                className="space-y-4"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ duration: 0.6, delay: 0.6 }}
              >
                <Collapsible open={isEducationOpen} onOpenChange={setIsEducationOpen}>
                  <CollapsibleTrigger className="flex items-center gap-3 text-sm hover:text-foreground transition-colors group w-full text-left glass-effect p-4 rounded-xl border border-primary/20 hover:border-primary/40">
                    <motion.div
                      animate={{ rotate: isEducationOpen ? 180 : 0 }}
                      className="text-primary"
                    >
                      <GraduationCap className="w-5 h-5" />
                    </motion.div>
                    <div className="flex-1">
                      <span className="font-semibold text-foreground">B.S. Computer Science</span>
                      <span className="text-muted-foreground ml-2">• 2020-2024</span>
                    </div>
                    <motion.div
                      animate={{ rotate: isEducationOpen ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                      className="text-muted-foreground"
                    >
                      <ChevronDown className="w-4 h-4" />
                    </motion.div>
                  </CollapsibleTrigger>
                  
                  <CollapsibleContent className="mt-4">
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      className="pl-8 space-y-4"
                    >
                      <div className="glass-effect p-6 rounded-xl border border-accent/20">
                        <div className="space-y-3 text-sm">
                          <p className="font-medium text-foreground flex items-center gap-2">
                            <Sparkles className="w-4 h-4 text-accent" />
                            Core Studies & Key Projects
                          </p>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                            {[
                              "Data Structures & Algorithms",
                              "Web Development", 
                              "Database Systems",
                              "Software Engineering",
                              "Computer Networks",
                              "Operating Systems"
                            ].map((course, i) => (
                              <motion.div
                                key={course}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: i * 0.1 }}
                                className="flex items-center gap-2 text-muted-foreground"
                              >
                                <div className="w-1 h-1 rounded-full bg-primary" />
                                {course}
                              </motion.div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  </CollapsibleContent>
                </Collapsible>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                transition={{ duration: 0.6, delay: 0.8 }}
              >
                <Button
                  variant="outline"
                  className="glass-effect border-accent/30 hover:border-accent/60 hover:bg-accent/10 text-accent group"
                  asChild
                >
                  <a href="#contact" className="flex items-center gap-2">
                    Let's Connect
                    <motion.div
                      animate={{ x: [0, 4, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    >
                      <ExternalLink className="w-4 h-4" />
                    </motion.div>
                  </a>
                </Button>
              </motion.div>
            </motion.div>
          </div>

          {/* Right Column - Tech Skills */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="space-y-6"
          >
            <div className="flex items-center gap-3 mb-6">
              <motion.div
                animate={{ 
                  rotateY: [0, 180, 360],
                  scale: [1, 1.05, 1]
                }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                className="w-10 h-10 rounded-xl bg-gradient-to-br from-accent to-orange-500 flex items-center justify-center"
              >
                <Code className="w-5 h-5 text-white" />
              </motion.div>
              <h3 className="font-serif text-2xl font-semibold bg-gradient-to-r from-accent via-orange-400 to-primary bg-clip-text text-transparent">
                Technical Skills
              </h3>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {techSkills.map((tech, index) => {
                const colors = proficiencyColors[tech.proficiency]
                
                return (
                  <motion.div
                    key={tech.name}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.9 }}
                    transition={{ 
                      duration: 0.4, 
                      delay: 0.6 + index * 0.05
                    }}
                    whileHover={{ 
                      scale: 1.02,
                      y: -2
                    }}
                    className="magnetic"
                  >
                    <div className={`glass-effect cursor-help transition-all duration-300 rounded-xl p-3 border relative overflow-hidden group ${colors.border}`}>
                      <div className="relative z-10 flex items-center gap-2">
                        <motion.div 
                          className={`${colors.text} p-1 rounded-lg ${colors.bg} border ${colors.border}`}
                          animate={{ rotate: [0, 360] }}
                          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                        >
                          {tech.icon}
                        </motion.div>
                        <div className="flex-1 min-w-0">
                          <div className={`font-medium text-sm ${colors.text} truncate`}>
                            {tech.name}
                          </div>
                          <div className="text-xs text-muted-foreground capitalize">
                            {tech.proficiency}
                          </div>
                        </div>
                      </div>

                      {/* Skill level indicator */}
                      <div className="mt-2 relative z-10">
                        <div className="w-full bg-muted/30 rounded-full h-1">
                          <motion.div
                            className={`h-1 rounded-full bg-gradient-to-r ${
                              tech.proficiency === 'experienced' ? 'from-accent to-orange-500' :
                              tech.proficiency === 'proficient' ? 'from-primary to-blue-500' :
                              tech.proficiency === 'comfortable' ? 'from-blue-500 to-cyan-500' :
                              'from-orange-500 to-yellow-500'
                            }`}
                            initial={{ width: 0 }}
                            animate={isInView ? { 
                              width: tech.proficiency === 'experienced' ? '85%' :
                                     tech.proficiency === 'proficient' ? '70%' :
                                     tech.proficiency === 'comfortable' ? '55%' : '35%'
                            } : { width: 0 }}
                            transition={{ duration: 1, delay: 0.8 + index * 0.05, ease: "easeOut" }}
                          />
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )
              })}
            </div>
            
            {/* Proficiency Legend */}
            <motion.div
              className="mt-6 p-4 glass-effect rounded-xl border border-primary/20"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 1 }}
            >
              <div className="grid grid-cols-2 gap-2 text-xs">
                {Object.entries(proficiencyColors).map(([level, colors], i) => (
                  <motion.div
                    key={level}
                    className="flex items-center gap-2"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 1.1 + i * 0.1 }}
                  >
                    <div className={`w-2 h-2 rounded-full border ${colors.border} ${colors.bg}`} />
                    <span className={`capitalize ${colors.text} font-medium text-xs`}>{level}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  )
}