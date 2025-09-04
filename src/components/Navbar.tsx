"use client"

import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover'
import {
  Menu,
  X,
  Download,
  Sun,
  Moon,
  ExternalLink,
  User,
  Mail,
  Sparkles,
  Zap
} from 'lucide-react'

interface NavbarProps {
  className?: string
}

const navLinks = [
  { href: '#home', label: 'Home', icon: <Sparkles className="w-4 h-4" /> },
  { href: '#about', label: 'About', icon: <User className="w-4 h-4" /> },
  { href: '#projects', label: 'Projects', icon: <Zap className="w-4 h-4" /> },
  { href: '#skills', label: 'Skills', icon: <Sparkles className="w-4 h-4" /> },
  { href: '#contact', label: 'Contact', icon: <Mail className="w-4 h-4" /> },
]

export default function Navbar({ className }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [isVisible, setIsVisible] = useState(true)
  const [lastScrollY, setLastScrollY] = useState(0)
  const [isDark, setIsDark] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  
  const navRef = useRef<HTMLElement>(null)
  const { scrollY } = useScroll()
  
  // Parallax effect
  const backgroundY = useTransform(scrollY, [0, 500], [0, -100])
  const navOpacity = useTransform(scrollY, [0, 100], [0.9, 0.95])

  // Initialize theme on mount
  useEffect(() => {
    setMounted(true)
    
    // Check for saved theme preference or default to light mode
    const savedTheme = localStorage.getItem('theme')
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    
    let shouldBeDark = false
    
    if (savedTheme) {
      shouldBeDark = savedTheme === 'dark'
    } else {
      shouldBeDark = systemPrefersDark
    }
    
    setIsDark(shouldBeDark)
    
    // Apply theme to document
    if (shouldBeDark) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [])

  // Handle scroll visibility with smooth animation
  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY
      
      if (currentScrollY < 10) {
        setIsVisible(true)
      } else if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setIsVisible(false)
      } else if (currentScrollY < lastScrollY) {
        setIsVisible(true)
      }
      
      setLastScrollY(currentScrollY)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [lastScrollY])

  // Enhanced active section detection
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id
            if (id && navLinks.find(link => link.href === `#${id}`)) {
              setActiveSection(id)
            }
          }
        })
      },
      {
        rootMargin: '-20% 0px -60% 0px',
        threshold: 0.1,
      }
    )

    navLinks.forEach(({ href }) => {
      const element = document.querySelector(href)
      if (element) {
        observer.observe(element)
      }
    })

    return () => observer.disconnect()
  }, [])

  // Mouse tracking for interactive effects
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (navRef.current) {
        const rect = navRef.current.getBoundingClientRect()
        setMousePosition({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top
        })
      }
    }

    const nav = navRef.current
    if (nav) {
      nav.addEventListener('mousemove', handleMouseMove)
      return () => nav.removeEventListener('mousemove', handleMouseMove)
    }
  }, [])

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setIsOpen(false)
  }

  const toggleTheme = () => {
    const newTheme = !isDark
    setIsDark(newTheme)
    
    // Save to localStorage
    localStorage.setItem('theme', newTheme ? 'dark' : 'light')
    
    // Apply to document
    if (newTheme) {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }

  // Prevent hydration mismatch
  if (!mounted) {
    return null
  }

  return (
    <motion.header
      ref={navRef}
      initial={{ y: -100, opacity: 0 }}
      animate={{
        y: isVisible ? 0 : -100,
        opacity: isVisible ? 1 : 0,
      }}
      transition={{ 
        duration: 0.6, 
        ease: [0.25, 0.46, 0.45, 0.94],
        type: "spring",
        stiffness: 100,
        damping: 15
      }}
      className={`fixed top-0 left-0 right-0 z-50 ${className}`}
      style={{ opacity: navOpacity }}
    >
      {/* Interactive cursor glow */}
      <motion.div
        className="absolute w-32 h-32 rounded-full bg-gradient-radial from-primary/20 via-purple-500/10 to-transparent pointer-events-none blur-xl"
        style={{
          x: mousePosition.x - 64,
          y: mousePosition.y - 64,
        }}
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.6, 0.3]
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      
      <div className="mx-auto px-4 sm:px-6 lg:px-8">
        <nav className="relative mt-6 mx-auto max-w-7xl">
          {/* Main Navigation Container with enhanced glass effect */}
          <motion.div 
            className="glass-effect rounded-2xl border border-primary/20 shadow-2xl relative overflow-hidden"
            style={{ y: backgroundY }}
            whileHover={{ 
              borderColor: "rgba(99, 102, 241, 0.4)",
              boxShadow: "0 0 30px rgba(99, 102, 241, 0.2)"
            }}
          >
            {/* Animated background gradient */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-primary/5 via-purple-500/5 to-accent/5 rounded-2xl"
              animate={{ 
                background: [
                  "linear-gradient(90deg, rgba(99,102,241,0.05) 0%, rgba(139,92,246,0.05) 50%, rgba(245,158,11,0.05) 100%)",
                  "linear-gradient(90deg, rgba(245,158,11,0.05) 0%, rgba(99,102,241,0.05) 50%, rgba(139,92,246,0.05) 100%)",
                  "linear-gradient(90deg, rgba(139,92,246,0.05) 0%, rgba(245,158,11,0.05) 50%, rgba(99,102,241,0.05) 100%)",
                  "linear-gradient(90deg, rgba(99,102,241,0.05) 0%, rgba(139,92,246,0.05) 50%, rgba(245,158,11,0.05) 100%)"
                ]
              }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            />
            
            <div className="flex items-center justify-between px-8 py-4 relative z-10">
              {/* Enhanced Brand Logo */}
              <motion.div
                className="flex-shrink-0"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
              >
                <button
                  onClick={() => scrollToSection('#home')}
                  className="relative group"
                  aria-label="Go to home section"
                >
                  <motion.div
                    className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-purple-600 flex items-center justify-center font-bold text-lg text-white shadow-lg relative overflow-hidden"
                    whileHover={{ 
                      rotate: 360,
                      boxShadow: "0 0 20px rgba(99, 102, 241, 0.5)"
                    }}
                    transition={{ duration: 0.6 }}
                  >
                    {/* Rotating background */}
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-br from-accent to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      animate={{ rotate: [0, 360] }}
                      transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                    />
                    <span className="relative z-10 font-serif">YH</span>
                  </motion.div>
                </button>
              </motion.div>

              {/* Desktop Navigation Links with enhanced animations */}
              <div className="hidden lg:flex items-center space-x-2">
                <div className="glass-effect rounded-xl p-1.5 border border-primary/10">
                  {navLinks.map(({ href, label, icon }) => (
                    <motion.button
                      key={href}
                      onClick={() => scrollToSection(href)}
                      className="relative px-6 py-3 text-sm font-medium rounded-lg transition-all duration-300 group"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      aria-current={activeSection === href.slice(1) ? 'page' : undefined}
                    >
                      {/* Active background with smooth morphing */}
                      {activeSection === href.slice(1) && (
                        <motion.div
                          layoutId="activeBackground"
                          className="absolute inset-0 bg-gradient-to-r from-primary/20 to-purple-500/20 rounded-lg border border-primary/30"
                          initial={false}
                          transition={{ 
                            type: "spring", 
                            stiffness: 500, 
                            damping: 30,
                            duration: 0.6
                          }}
                        />
                      )}
                      
                      {/* Hover glow effect */}
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-primary/10 to-purple-500/10 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      />
                      
                      <span className={`relative z-10 flex items-center gap-2 ${
                        activeSection === href.slice(1)
                          ? 'text-primary font-semibold'
                          : 'text-muted-foreground group-hover:text-foreground'
                      }`}>
                        <motion.div
                          animate={{ 
                            rotate: activeSection === href.slice(1) ? 360 : 0 
                          }}
                          transition={{ duration: 0.5 }}
                        >
                          {icon}
                        </motion.div>
                        {label}
                      </span>
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Right Actions with enhanced styling */}
              <div className="flex items-center space-x-3">
                {/* Resume Download Button */}
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button
                    variant="outline"
                    size="sm"
                    className="hidden sm:flex items-center space-x-2 rounded-xl glass-effect border-accent/30 hover:border-accent/60 hover:bg-accent/10 text-accent transition-all duration-300"
                    aria-label="Download resume"
                  >
                    <Download className="w-4 h-4" />
                    <span className="hidden md:inline font-medium">Resume</span>
                  </Button>
                </motion.div>

                {/* Theme Toggle with rotation animation */}
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={toggleTheme}
                    className="rounded-xl p-3 glass-effect hover:bg-primary/10 transition-all duration-300"
                    aria-label={`Switch to ${isDark ? 'light' : 'dark'} theme`}
                  >
                    <motion.div
                      animate={{ rotate: isDark ? 0 : 180 }}
                      transition={{ duration: 0.5, ease: "easeInOut" }}
                    >
                      {isDark ? (
                        <Sun className="w-4 h-4 text-amber-400" />
                      ) : (
                        <Moon className="w-4 h-4 text-primary" />
                      )}
                    </motion.div>
                  </Button>
                </motion.div>

                {/* Enhanced Profile Menu */}
                <Popover>
                  <PopoverTrigger asChild>
                    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                      <Button
                        variant="ghost"
                        className="rounded-xl p-1.5 glass-effect hover:bg-primary/10 transition-all duration-300 relative group"
                        aria-label="Open profile menu"
                      >
                        <Avatar className="w-8 h-8 border-2 border-primary/30 group-hover:border-primary/60 transition-colors">
                          <AvatarImage src="/avatar.jpg" alt="Profile" />
                          <AvatarFallback className="bg-gradient-to-br from-primary to-purple-600 text-white text-sm font-bold">
                            YH
                          </AvatarFallback>
                        </Avatar>
                        
                        {/* Online status indicator */}
                        <motion.div
                          className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-400 border-2 border-background rounded-full"
                          animate={{ scale: [1, 1.2, 1] }}
                          transition={{ duration: 2, repeat: Infinity }}
                        />
                      </Button>
                    </motion.div>
                  </PopoverTrigger>
                  <PopoverContent className="w-56 p-3 glass-effect border-primary/20" align="end">
                    <div className="space-y-2">
                      {[
                        { icon: <Download className="w-4 h-4" />, label: "Resume", action: () => {} },
                        { icon: <Mail className="w-4 h-4" />, label: "Contact", action: () => scrollToSection('#contact') },
                        { icon: <ExternalLink className="w-4 h-4" />, label: "LinkedIn", action: () => {} }
                      ].map((item, index) => (
                        <motion.div
                          key={item.label}
                          whileHover={{ x: 4 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          <Button
                            variant="ghost"
                            size="sm"
                            className="w-full justify-start rounded-lg hover:bg-primary/10 transition-colors duration-200"
                            onClick={item.action}
                          >
                            {item.icon}
                            <span className="ml-2">{item.label}</span>
                          </Button>
                        </motion.div>
                      ))}
                    </div>
                  </PopoverContent>
                </Popover>

                {/* Mobile Menu Toggle */}
                <motion.div 
                  className="lg:hidden"
                  whileHover={{ scale: 1.05 }} 
                  whileTap={{ scale: 0.95 }}
                >
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setIsOpen(!isOpen)}
                    className="rounded-xl p-3 glass-effect"
                    aria-label={isOpen ? 'Close menu' : 'Open menu'}
                    aria-expanded={isOpen}
                  >
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={isOpen ? 'close' : 'open'}
                        initial={{ rotate: -90, opacity: 0 }}
                        animate={{ rotate: 0, opacity: 1 }}
                        exit={{ rotate: 90, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                      >
                        {isOpen ? (
                          <X className="w-5 h-5" />
                        ) : (
                          <Menu className="w-5 h-5" />
                        )}
                      </motion.div>
                    </AnimatePresence>
                  </Button>
                </motion.div>
              </div>
            </div>
          </motion.div>

          {/* Enhanced Mobile Menu */}
          <AnimatePresence>
            {isOpen && (
              <motion.div
                initial={{ opacity: 0, y: -30, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -30, scale: 0.95 }}
                transition={{ 
                  duration: 0.3, 
                  ease: [0.25, 0.46, 0.45, 0.94] 
                }}
                className="lg:hidden absolute top-full left-0 right-0 mt-4"
              >
                <div className="glass-effect rounded-2xl border border-primary/20 shadow-2xl p-6 mx-4 relative overflow-hidden">
                  {/* Background animation */}
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-br from-primary/5 via-purple-500/5 to-accent/5 rounded-2xl"
                    animate={{ 
                      background: [
                        "linear-gradient(135deg, rgba(99,102,241,0.05) 0%, rgba(139,92,246,0.05) 50%, rgba(245,158,11,0.05) 100%)",
                        "linear-gradient(225deg, rgba(245,158,11,0.05) 0%, rgba(99,102,241,0.05) 50%, rgba(139,92,246,0.05) 100%)"
                      ]
                    }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  />
                  
                  <div className="space-y-3 relative z-10">
                    {navLinks.map(({ href, label, icon }, index) => (
                      <motion.button
                        key={href}
                        onClick={() => scrollToSection(href)}
                        className={`w-full text-left px-6 py-4 rounded-xl transition-all duration-300 flex items-center gap-3 group ${
                          activeSection === href.slice(1)
                            ? 'text-primary bg-primary/10 border border-primary/20 font-semibold'
                            : 'text-muted-foreground hover:text-foreground hover:bg-muted/30'
                        }`}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        whileHover={{ x: 8 }}
                        whileTap={{ scale: 0.95 }}
                        aria-current={activeSection === href.slice(1) ? 'page' : undefined}
                      >
                        <motion.div
                          animate={{ 
                            rotate: activeSection === href.slice(1) ? 360 : 0,
                            scale: activeSection === href.slice(1) ? 1.1 : 1
                          }}
                          transition={{ duration: 0.5 }}
                        >
                          {icon}
                        </motion.div>
                        <span>{label}</span>
                      </motion.button>
                    ))}
                    
                    <div className="pt-4 border-t border-border/50">
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: navLinks.length * 0.1 + 0.1 }}
                      >
                        <Button
                          variant="ghost"
                          size="sm"
                          className="w-full justify-start glass-effect hover:bg-accent/10 text-accent"
                          aria-label="Download resume"
                        >
                          <Download className="w-4 h-4 mr-3" />
                          Download Resume
                        </Button>
                      </motion.div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </nav>
      </div>
    </motion.header>
  )
}