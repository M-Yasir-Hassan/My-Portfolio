"use client"

import { ArrowUp, Github, Twitter, Linkedin } from "lucide-react"
import { toast } from "sonner"
import { motion } from "motion/react"

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    })
    toast.success("Scrolled to top")
  }

  const currentYear = new Date().getFullYear()

  return (
    <motion.footer
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="bg-card border-t border-border"
    >
      <div className="container max-w-6xl mx-auto px-6 py-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Copyright and Navigation */}
          <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6">
            <p className="text-sm text-muted-foreground">
              © {currentYear} All rights reserved.
            </p>
            <nav className="flex items-center gap-4">
              <a
                href="/privacy"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200"
                aria-label="Privacy Policy"
              >
                Privacy
              </a>
              <a
                href="/terms"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-200"
                aria-label="Terms of Service"
              >
                Terms
              </a>
              <button
                onClick={scrollToTop}
                className="text-sm text-muted-foreground hover:text-primary transition-colors duration-200 flex items-center gap-1"
                aria-label="Back to top"
              >
                <ArrowUp className="w-3 h-3" />
                Top
              </button>
            </nav>
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-4">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-accent transition-colors duration-200"
              aria-label="GitHub"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-accent transition-colors duration-200"
              aria-label="Twitter"
            >
              <Twitter className="w-5 h-5" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-accent transition-colors duration-200"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-5 h-5" />
            </a>
          </div>
        </div>
      </div>
    </motion.footer>
  )
}