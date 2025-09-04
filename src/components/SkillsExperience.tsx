"use client"

import { useEffect, useRef, useState } from "react"
import { motion, useAnimation, useInView } from "framer-motion"
import { Progress } from "@/components/ui/progress"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { 
  Code2, 
  Server, 
  Brain, 
  Wrench, 
  GraduationCap, 
  Briefcase,
  Download,
  FileText
} from "lucide-react"

interface Skill {
  name: string
  percentage: number
  icon: React.ReactNode
}

interface TimelineItem {
  type: 'education' | 'role'
  title: string
  organization: string
  dateRange: string
  description: string[]
  icon: React.ReactNode
}

const skillGroups: { category: string; skills: Skill[] }[] = [
  {
    category: "Frontend",
    skills: [
      { name: "React/Next.js", percentage: 92, icon: <Code2 className="w-4 h-4" /> },
      { name: "TypeScript", percentage: 88, icon: <Code2 className="w-4 h-4" /> },
      { name: "Tailwind CSS", percentage: 90, icon: <Code2 className="w-4 h-4" /> }
    ]
  },
  {
    category: "Backend",
    skills: [
      { name: "Node.js", percentage: 85, icon: <Server className="w-4 h-4" /> },
      { name: "Python", percentage: 82, icon: <Server className="w-4 h-4" /> },
      { name: "PostgreSQL", percentage: 78, icon: <Server className="w-4 h-4" /> }
    ]
  },
  {
    category: "ML/AI",
    skills: [
      { name: "PyTorch", percentage: 75, icon: <Brain className="w-4 h-4" /> },
      { name: "TensorFlow", percentage: 70, icon: <Brain className="w-4 h-4" /> },
      { name: "Scikit-learn", percentage: 80, icon: <Brain className="w-4 h-4" /> }
    ]
  },
  {
    category: "Tools",
    skills: [
      { name: "Git/GitHub", percentage: 90, icon: <Wrench className="w-4 h-4" /> },
      { name: "Docker", percentage: 72, icon: <Wrench className="w-4 h-4" /> },
      { name: "AWS", percentage: 68, icon: <Wrench className="w-4 h-4" /> }
    ]
  }
]

const timelineItems: TimelineItem[] = [
  {
    type: 'education',
    title: 'BSc Computer Science',
    organization: 'University of Technology',
    dateRange: '2020 - 2024',
    description: [
      'First Class Honours with distinction',
      'Specialized in AI and Software Engineering',
      'Dean\'s List for academic excellence'
    ],
    icon: <GraduationCap className="w-5 h-5" />
  },
  {
    type: 'role',
    title: 'Full-Stack Developer Intern',
    organization: 'TechStart Inc.',
    dateRange: 'Jun 2023 - Aug 2023',
    description: [
      'Built responsive web applications using React and Node.js',
      'Implemented RESTful APIs and database optimization',
      'Collaborated with design team on UI/UX improvements'
    ],
    icon: <Briefcase className="w-5 h-5" />
  },
  {
    type: 'role',
    title: 'ML Research Assistant',
    organization: 'University Research Lab',
    dateRange: 'Jan 2023 - May 2023',
    description: [
      'Developed computer vision models for medical imaging',
      'Published research paper on deep learning applications',
      'Mentored junior students in ML fundamentals'
    ],
    icon: <Brain className="w-5 h-5" />
  }
]

function AnimatedProgress({ value, delay = 0 }: { value: number; delay?: number }) {
  const [progress, setProgress] = useState(0)
  const [counter, setCounter] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, threshold: 0.3 })

  useEffect(() => {
    if (isInView) {
      const timer = setTimeout(() => {
        const duration = 1500
        const steps = 60
        const increment = value / steps
        const stepDuration = duration / steps

        let currentValue = 0
        const interval = setInterval(() => {
          currentValue += increment
          if (currentValue >= value) {
            currentValue = value
            clearInterval(interval)
          }
          setProgress(currentValue)
          setCounter(Math.round(currentValue))
        }, stepDuration)

        return () => clearInterval(interval)
      }, delay)

      return () => clearTimeout(timer)
    }
  }, [isInView, value, delay])

  return (
    <div ref={ref} className="space-y-2">
      <Progress value={progress} className="h-2" />
      <span className="text-sm font-medium text-primary">{counter}%</span>
    </div>
  )
}

function SkillGroup({ category, skills, index }: { 
  category: string; 
  skills: Skill[]; 
  index: number 
}) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, threshold: 0.2 })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -30 }}
      animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -30 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="space-y-4"
    >
      <h3 className="text-lg font-semibold text-foreground">{category}</h3>
      <div className="space-y-4">
        {skills.map((skill, skillIndex) => (
          <div key={skill.name} className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="text-muted-foreground">{skill.icon}</div>
                <span className="text-sm font-medium text-foreground">{skill.name}</span>
              </div>
            </div>
            <AnimatedProgress 
              value={skill.percentage} 
              delay={index * 100 + skillIndex * 50}
            />
          </div>
        ))}
      </div>
    </motion.div>
  )
}

function TimelineItem({ item, index }: { item: TimelineItem; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, threshold: 0.3 })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: 30 }}
      animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      className="relative"
    >
      {/* Timeline line */}
      <div className="absolute left-6 top-12 bottom-0 w-px bg-border" />
      
      <Card className="ml-16 bg-card border-border">
        <CardContent className="p-6">
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
              {item.icon}
            </div>
            <div className="flex-1 space-y-2">
              <div className="flex items-center justify-between">
                <h4 className="font-semibold text-foreground">{item.title}</h4>
                <span className="text-xs font-medium text-accent px-2 py-1 rounded-full bg-accent/10">
                  {item.dateRange}
                </span>
              </div>
              <p className="text-sm text-muted-foreground font-medium">{item.organization}</p>
              <ul className="space-y-1">
                {item.description.map((desc, i) => (
                  <li key={i} className="text-sm text-muted-foreground flex items-start gap-2">
                    <span className="w-1 h-1 rounded-full bg-primary mt-2 flex-shrink-0" />
                    {desc}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
      
      {/* Timeline dot */}
      <div className="absolute left-5 top-6 w-3 h-3 rounded-full bg-primary border-2 border-background" />
    </motion.div>
  )
}

export default function SkillsExperience() {
  return (
    <section className="bg-background py-16">
      <div className="container max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-foreground mb-4">
            Skills & Experience
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A comprehensive overview of my technical expertise and professional journey, 
            showcasing both proficiency levels and real-world application.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Skills Section */}
          <div className="space-y-8">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-semibold text-foreground">Technical Skills</h3>
              <Button variant="outline" size="sm" className="gap-2">
                <Download className="w-4 h-4" />
                Download CV
              </Button>
            </div>
            
            <div className="space-y-8">
              {skillGroups.map((group, index) => (
                <SkillGroup
                  key={group.category}
                  category={group.category}
                  skills={group.skills}
                  index={index}
                />
              ))}
            </div>
          </div>

          {/* Experience Timeline */}
          <div className="space-y-8">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-semibold text-foreground">Education & Experience</h3>
              <Button variant="ghost" size="sm" className="gap-2">
                <FileText className="w-4 h-4" />
                View Transcripts
              </Button>
            </div>
            
            <div className="space-y-6">
              {timelineItems.map((item, index) => (
                <TimelineItem key={`${item.type}-${index}`} item={item} index={index} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}