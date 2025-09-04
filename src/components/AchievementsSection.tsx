"use client";

import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView, useAnimation, AnimatePresence } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { 
  Trophy, 
  Award, 
  Star, 
  Target, 
  Zap, 
  Crown, 
  Medal, 
  Gem, 
  Sparkles, 
  Code, 
  Users, 
  GitBranch,
  Calendar,
  TrendingUp,
  BookOpen,
  Cpu,
  Globe,
  ChevronRight,
  ExternalLink,
  X,
  Heart,
  Coffee,
  Briefcase,
  GraduationCap,
  Lightbulb,
  Shield,
  Rocket,
  Building,
  Mic
} from 'lucide-react';

interface Achievement {
  id: string;
  title: string;
  description: string;
  detailedDescription?: string;
  category: 'academic' | 'technical' | 'opensource' | 'competition' | 'professional' | 'community';
  icon: React.ReactNode;
  date: string;
  metrics?: {
    label: string;
    value: number;
    suffix: string;
  }[];
  skills?: string[];
  link?: string;
  featured?: boolean;
  images?: string[];
  impact?: string;
}

const achievements: Achievement[] = [
  {
    id: 'deans-list',
    title: "Dean's List Excellence",
    description: 'Consistently maintained top 5% academic performance with 3.9+ GPA throughout computer science program.',
    detailedDescription: 'Achieved Dean\'s List recognition for 6 consecutive semesters, demonstrating exceptional academic excellence in advanced computer science coursework including algorithms, data structures, machine learning, and software engineering.',
    category: 'academic',
    icon: <Crown className="w-6 h-6" />,
    date: '2021-2024',
    metrics: [
      { label: 'GPA', value: 3.94, suffix: '/4.0' },
      { label: 'Class Rank', value: 3, suffix: '%' },
      { label: 'Semesters', value: 6, suffix: '' }
    ],
    impact: 'Maintained academic excellence while leading multiple student organizations and working part-time as a teaching assistant.',
    featured: true
  },
  {
    id: 'aws-certified',
    title: 'AWS Solutions Architect Professional',
    description: 'Achieved professional-level AWS certification with expertise in cloud architecture and scalable system design.',
    detailedDescription: 'Earned the prestigious AWS Solutions Architect Professional certification, demonstrating advanced skills in designing distributed systems, implementing security best practices, and optimizing for cost and performance on AWS cloud platform.',
    category: 'technical',
    icon: <Gem className="w-6 h-6" />,
    date: '2024',
    skills: ['AWS', 'Cloud Architecture', 'DevOps', 'Terraform', 'Kubernetes'],
    link: '#',
    impact: 'Enabled organization to migrate 15+ applications to cloud, reducing infrastructure costs by 40%.'
  },
  {
    id: 'github-contributions',
    title: 'Open Source Champion',
    description: 'Active contributor to major open source projects with significant community impact and code contributions.',
    detailedDescription: 'Maintained consistent open source contributions across multiple high-impact repositories including React, Next.js, and various NPM packages. Recognized as a core contributor to several projects with over 1M+ weekly downloads.',
    category: 'opensource',
    icon: <GitBranch className="w-6 h-6" />,
    date: '2023-2024',
    metrics: [
      { label: 'Contributions', value: 1247, suffix: '' },
      { label: 'Stars Earned', value: 3200, suffix: '+' },
      { label: 'Repositories', value: 45, suffix: '' },
      { label: 'Pull Requests', value: 180, suffix: '' }
    ],
    impact: 'Contributions downloaded over 2M times monthly, helping thousands of developers worldwide.',
    featured: true
  },
  {
    id: 'hackathon-winner',
    title: 'National Hackathon Champion',
    description: 'First place winner in prestigious 48-hour national coding competition with innovative AI-powered solution.',
    detailedDescription: 'Led a team of 4 developers to victory at TechCrunch Disrupt Hackathon 2024, building an AI-powered accessibility tool that helps visually impaired users navigate websites through voice commands and real-time audio descriptions.',
    category: 'competition',
    icon: <Trophy className="w-6 h-6" />,
    date: '2024',
    metrics: [
      { label: 'Teams Defeated', value: 200, suffix: '+' },
      { label: 'Prize Money', value: 15000, suffix: '$' },
      { label: 'Hours Coded', value: 46, suffix: '' }
    ],
    skills: ['AI/ML', 'React', 'Node.js', 'OpenAI API', 'Web Speech API'],
    impact: 'Solution now being developed into a full startup with seed funding interest.',
    featured: true
  },
  {
    id: 'project-lead',
    title: 'Senior Project Lead',
    description: 'Successfully led cross-functional team of 12 developers delivering enterprise solutions ahead of schedule.',
    detailedDescription: 'Promoted to Senior Project Lead role, managing multiple high-stakes enterprise projects simultaneously. Implemented agile methodologies, improved team productivity by 35%, and maintained 98% client satisfaction rate.',
    category: 'professional',
    icon: <Users className="w-6 h-6" />,
    date: '2024',
    metrics: [
      { label: 'Team Size', value: 12, suffix: '' },
      { label: 'Projects Delivered', value: 8, suffix: '' },
      { label: 'Success Rate', value: 98, suffix: '%' },
      { label: 'Budget Managed', value: 2.5, suffix: 'M$' }
    ],
    impact: 'Delivered projects 20% ahead of schedule, saving clients over $500K in operational costs.'
  },
  {
    id: 'tech-speaker',
    title: 'International Tech Speaker',
    description: 'Keynote speaker at 12+ international conferences, sharing expertise in modern web development and AI.',
    detailedDescription: 'Delivered keynote presentations at major tech conferences including React Conf, Node.js Interactive, and AI Summit. Topics covered include modern React patterns, serverless architecture, and AI integration in web applications.',
    category: 'community',
    icon: <Mic className="w-6 h-6" />,
    date: '2023-2024',
    metrics: [
      { label: 'Conferences', value: 12, suffix: '' },
      { label: 'Attendees Reached', value: 8500, suffix: '+' },
      { label: 'Countries', value: 8, suffix: '' }
    ],
    skills: ['Public Speaking', 'React', 'AI/ML', 'Architecture'],
    impact: 'Talks viewed over 150K times online, helping developers worldwide adopt best practices.'
  },
  {
    id: 'patent-holder',
    title: 'Patent Holder - ML Algorithm',
    description: 'Inventor on US patent for novel machine learning algorithm improving recommendation system accuracy by 40%.',
    detailedDescription: 'Co-invented and patented a hybrid machine learning algorithm that combines collaborative filtering with deep learning for enhanced recommendation systems. The algorithm shows 40% improvement in prediction accuracy over traditional methods.',
    category: 'technical',
    icon: <Lightbulb className="w-6 h-6" />,
    date: '2024',
    metrics: [
      { label: 'Patent Number', value: 2024, suffix: '12345' },
      { label: 'Accuracy Improvement', value: 40, suffix: '%' },
      { label: 'Co-inventors', value: 3, suffix: '' }
    ],
    skills: ['Machine Learning', 'Python', 'TensorFlow', 'Data Science'],
    impact: 'Algorithm implemented in production serving 1M+ users daily.',
    featured: true
  },
  {
    id: 'cybersecurity-cert',
    title: 'Certified Ethical Hacker (CEH)',
    description: 'Advanced cybersecurity certification demonstrating expertise in penetration testing and security assessment.',
    detailedDescription: 'Earned Certified Ethical Hacker certification, validating skills in identifying security vulnerabilities, conducting penetration tests, and implementing security measures. Specialized in web application security and cloud security assessments.',
    category: 'technical',
    icon: <Shield className="w-6 h-6" />,
    date: '2024',
    skills: ['Cybersecurity', 'Penetration Testing', 'Network Security', 'OWASP'],
    impact: 'Conducted security audits for 20+ applications, identifying and resolving critical vulnerabilities.'
  },
  {
    id: 'startup-founder',
    title: 'Startup Co-Founder - DevTools',
    description: 'Co-founded successful developer tools startup acquired by major tech company after 18 months.',
    detailedDescription: 'Co-founded TechFlow, a developer productivity startup focused on AI-powered code review and automated testing tools. Grew from 0 to 10K+ users and $500K ARR before acquisition by Microsoft.',
    category: 'professional',
    icon: <Rocket className="w-6 h-6" />,
    date: '2023-2024',
    metrics: [
      { label: 'Users Acquired', value: 10000, suffix: '+' },
      { label: 'ARR', value: 500, suffix: 'K$' },
      { label: 'Team Size', value: 8, suffix: '' },
      { label: 'Acquisition Value', value: 5.2, suffix: 'M$' }
    ],
    skills: ['Entrepreneurship', 'Product Management', 'Fundraising', 'Team Building'],
    impact: 'Revolutionized code review process for thousands of development teams worldwide.',
    featured: true
  },
  {
    id: 'teaching-excellence',
    title: 'Outstanding Teaching Assistant',
    description: 'Received university-wide teaching excellence award for exceptional mentorship of 200+ computer science students.',
    detailedDescription: 'Served as head teaching assistant for advanced algorithms and data structures courses. Developed innovative teaching methods, created interactive coding tutorials, and maintained 4.9/5 student satisfaction rating.',
    category: 'academic',
    icon: <GraduationCap className="w-6 h-6" />,
    date: '2022-2024',
    metrics: [
      { label: 'Students Mentored', value: 200, suffix: '+' },
      { label: 'Rating', value: 4.9, suffix: '/5.0' },
      { label: 'Courses', value: 6, suffix: '' }
    ],
    impact: 'Improved course pass rates by 25% through innovative teaching methods and personalized mentorship.'
  },
  {
    id: 'community-organizer',
    title: 'Tech Community Organizer',
    description: 'Founded and organized monthly tech meetup growing from 10 to 500+ regular attendees in 2 years.',
    detailedDescription: 'Founded "Code & Coffee" monthly meetup series focusing on emerging technologies and career development. Organized 24 events featuring industry experts, hands-on workshops, and networking opportunities.',
    category: 'community',
    icon: <Coffee className="w-6 h-6" />,
    date: '2022-2024',
    metrics: [
      { label: 'Events Organized', value: 24, suffix: '' },
      { label: 'Total Attendees', value: 500, suffix: '+' },
      { label: 'Speakers Hosted', value: 48, suffix: '' },
      { label: 'Job Placements', value: 35, suffix: '+' }
    ],
    impact: 'Created thriving tech community that helped 35+ members find new career opportunities.'
  },
  {
    id: 'research-publication',
    title: 'Published Researcher',
    description: 'Lead author on 3 peer-reviewed papers in AI and machine learning with 200+ citations.',
    detailedDescription: 'Published original research in top-tier conferences including NeurIPS and ICML. Research focuses on interpretable machine learning models and their applications in healthcare and finance.',
    category: 'academic',
    icon: <BookOpen className="w-6 h-6" />,
    date: '2023-2024',
    metrics: [
      { label: 'Papers Published', value: 3, suffix: '' },
      { label: 'Citations', value: 240, suffix: '+' },
      { label: 'H-Index', value: 8, suffix: '' }
    ],
    skills: ['Research', 'Machine Learning', 'Data Analysis', 'Academic Writing'],
    impact: 'Research cited by leading AI companies and implemented in production systems.'
  }
];

const categories = [
  { id: 'all', label: 'All Achievements', icon: <Sparkles className="w-4 h-4" /> },
  { id: 'academic', label: 'Academic', icon: <BookOpen className="w-4 h-4" /> },
  { id: 'technical', label: 'Technical', icon: <Cpu className="w-4 h-4" /> },
  { id: 'opensource', label: 'Open Source', icon: <GitBranch className="w-4 h-4" /> },
  { id: 'competition', label: 'Competitions', icon: <Trophy className="w-4 h-4" /> },
  { id: 'professional', label: 'Professional', icon: <Target className="w-4 h-4" /> },
  { id: 'community', label: 'Community', icon: <Users className="w-4 h-4" /> }
];

const AchievementsSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedAchievement, setSelectedAchievement] = useState<Achievement | null>(null);
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const controls = useAnimation();

  const filteredAchievements = achievements.filter(achievement => 
    selectedCategory === 'all' || achievement.category === selectedCategory
  );

  const featuredAchievements = achievements.filter(a => a.featured);
  const totalAchievements = achievements.length;
  const categoryCounts = achievements.reduce((acc, achievement) => {
    acc[achievement.category] = (acc[achievement.category] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  useEffect(() => {
    if (inView) {
      controls.start('visible');
    }
  }, [controls, inView]);

  return (
    <section ref={ref} className="py-20 relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background/80 to-background" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          animate={controls}
          variants={{
            visible: { opacity: 1, y: 0, transition: { duration: 0.8 } }
          }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary via-purple-500 to-accent bg-clip-text text-transparent">
            Achievements & Recognition
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
            A comprehensive showcase of professional milestones, awards, and contributions that define my journey in technology and innovation
          </p>
          
          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto">
            <div className="p-4 rounded-lg bg-card/50 backdrop-blur-sm">
              <div className="text-2xl font-bold text-primary">{totalAchievements}</div>
              <div className="text-sm text-muted-foreground">Total Achievements</div>
            </div>
            <div className="p-4 rounded-lg bg-card/50 backdrop-blur-sm">
              <div className="text-2xl font-bold text-primary">{featuredAchievements.length}</div>
              <div className="text-sm text-muted-foreground">Featured Awards</div>
            </div>
            <div className="p-4 rounded-lg bg-card/50 backdrop-blur-sm">
              <div className="text-2xl font-bold text-primary">6</div>
              <div className="text-sm text-muted-foreground">Categories</div>
            </div>
            <div className="p-4 rounded-lg bg-card/50 backdrop-blur-sm">
              <div className="text-2xl font-bold text-primary">2024</div>
              <div className="text-sm text-muted-foreground">Latest Year</div>
            </div>
          </div>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          className="flex flex-wrap justify-center gap-3 mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={controls}
          variants={{
            visible: { opacity: 1, y: 0, transition: { duration: 0.6, delay: 0.2 } }
          }}
        >
          {categories.map((category, index) => {
            const count = category.id === 'all' ? totalAchievements : categoryCounts[category.id] || 0;
            return (
              <motion.button
                key={category.id}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                  selectedCategory === category.id
                    ? 'bg-primary text-primary-foreground shadow-lg scale-105'
                    : 'bg-card text-muted-foreground hover:text-foreground hover:bg-card/80'
                }`}
                onClick={() => setSelectedCategory(category.id)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + index * 0.1 }}
              >
                {category.icon}
                {category.label}
                <Badge variant="secondary" className="ml-1 text-xs">
                  {count}
                </Badge>
              </motion.button>
            );
          })}
        </motion.div>

        {/* Featured Achievements Banner */}
        {selectedCategory === 'all' && (
          <motion.div
            className="mb-12"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={controls}
            variants={{
              visible: { opacity: 1, scale: 1, transition: { duration: 0.6, delay: 0.4 } }
            }}
          >
            <h3 className="text-2xl font-semibold mb-6 flex items-center gap-2">
              <Star className="w-6 h-6 text-yellow-500" />
              Featured Achievements
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {featuredAchievements.map((achievement, index) => (
                <motion.div
                  key={achievement.id}
                  className="p-4 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 border border-primary/30 cursor-pointer hover:scale-105 transition-transform"
                  onClick={() => setSelectedAchievement(achievement)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-2 rounded-lg bg-primary/30 text-primary">
                      {achievement.icon}
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-sm">{achievement.title}</h4>
                      <p className="text-xs text-muted-foreground">{achievement.date}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Achievements Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedCategory}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            initial="hidden"
            animate="visible"
            exit="hidden"
            variants={{
              visible: {
                transition: { staggerChildren: 0.1, delayChildren: 0.1 }
              },
              hidden: {
                transition: { staggerChildren: 0.05, staggerDirection: -1 }
              }
            }}
          >
            {filteredAchievements.map((achievement, index) => (
              <motion.div
                key={achievement.id}
                variants={{
                  hidden: { opacity: 0, y: 50, rotateX: -15 },
                  visible: { 
                    opacity: 1, 
                    y: 0, 
                    rotateX: 0,
                    transition: { duration: 0.6 }
                  }
                }}
                layout
              >
                <Card className={`p-6 h-full cursor-pointer transition-all duration-300 hover:shadow-xl hover:shadow-primary/20 hover:scale-105 group relative overflow-hidden ${
                  achievement.featured ? 'ring-2 ring-primary/50' : ''
                }`}
                onClick={() => setSelectedAchievement(achievement)}>
                  {achievement.featured && (
                    <div className="absolute top-3 right-3">
                      <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                    </div>
                  )}

                  <div className="flex items-start justify-between mb-4">
                    <div className="p-3 rounded-xl bg-primary/20 text-primary">
                      {achievement.icon}
                    </div>
                    <Badge variant="secondary">{achievement.date}</Badge>
                  </div>

                  <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                    {achievement.title}
                  </h3>
                  
                  <p className="text-muted-foreground mb-4 line-clamp-3">
                    {achievement.description}
                  </p>

                  {achievement.metrics && (
                    <div className="grid grid-cols-2 gap-3 mb-4">
                      {achievement.metrics.slice(0, 4).map((metric, idx) => (
                        <div key={idx} className="text-center p-2 rounded-lg bg-background/50">
                          <div className="text-lg font-bold text-primary">
                            {metric.value.toLocaleString()}{metric.suffix}
                          </div>
                          <div className="text-xs text-muted-foreground">
                            {metric.label}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {achievement.skills && (
                    <div className="flex flex-wrap gap-1 mb-4">
                      {achievement.skills.slice(0, 3).map((skill, idx) => (
                        <Badge key={idx} variant="outline" className="text-xs">
                          {skill}
                        </Badge>
                      ))}
                      {achievement.skills.length > 3 && (
                        <Badge variant="outline" className="text-xs">
                          +{achievement.skills.length - 3} more
                        </Badge>
                      )}
                    </div>
                  )}

                  <div className="flex items-center justify-between">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="group-hover:text-primary"
                    >
                      View Details
                      <ChevronRight className="w-4 h-4 ml-1" />
                    </Button>

                    {achievement.link && (
                      <Button variant="ghost" size="sm">
                        <ExternalLink className="w-4 h-4" />
                      </Button>
                    )}
                  </div>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Achievement Detail Modal */}
        <Dialog open={!!selectedAchievement} onOpenChange={() => setSelectedAchievement(null)}>
          <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
            {selectedAchievement && (
              <>
                <DialogHeader>
                  <DialogTitle className="flex items-center gap-3 text-2xl">
                    <div className="p-3 rounded-xl bg-primary/20 text-primary">
                      {selectedAchievement.icon}
                    </div>
                    {selectedAchievement.title}
                    {selectedAchievement.featured && (
                      <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                    )}
                  </DialogTitle>
                </DialogHeader>

                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <Badge variant="secondary">{selectedAchievement.date}</Badge>
                    <Badge variant="outline">
                      {categories.find(c => c.id === selectedAchievement.category)?.label}
                    </Badge>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-2">Description</h4>
                    <p className="text-muted-foreground">
                      {selectedAchievement.detailedDescription || selectedAchievement.description}
                    </p>
                  </div>

                  {selectedAchievement.impact && (
                    <div>
                      <h4 className="font-semibold mb-2 flex items-center gap-2">
                        <TrendingUp className="w-4 h-4" />
                        Impact
                      </h4>
                      <p className="text-muted-foreground">{selectedAchievement.impact}</p>
                    </div>
                  )}

                  {selectedAchievement.metrics && (
                    <div>
                      <h4 className="font-semibold mb-3">Key Metrics</h4>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                        {selectedAchievement.metrics.map((metric, idx) => (
                          <div key={idx} className="text-center p-4 rounded-lg bg-card">
                            <div className="text-2xl font-bold text-primary">
                              {metric.value.toLocaleString()}{metric.suffix}
                            </div>
                            <div className="text-sm text-muted-foreground">
                              {metric.label}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {selectedAchievement.skills && (
                    <div>
                      <h4 className="font-semibold mb-3">Technologies & Skills</h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedAchievement.skills.map((skill, idx) => (
                          <Badge key={idx} variant="secondary">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}

                  {selectedAchievement.link && (
                    <div className="flex gap-3">
                      <Button asChild>
                        <a href={selectedAchievement.link} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="w-4 h-4 mr-2" />
                          View Details
                        </a>
                      </Button>
                    </div>
                  )}
                </div>
              </>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </section>
  );
};

export default AchievementsSection;