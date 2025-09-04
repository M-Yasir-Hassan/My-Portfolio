"use client"

import { useState } from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { Button } from "@/components/ui/button"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { 
  Send, 
  Mail, 
  Github, 
  Linkedin, 
  Copy, 
  Check,
  Loader2
} from "lucide-react"
import { toast } from "sonner"

const formSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().min(1, "Email is required").email("Please enter a valid email"),
  subject: z.string().optional(),
  message: z.string().min(1, "Message is required").min(10, "Message must be at least 10 characters"),
})

type FormData = z.infer<typeof formSchema>

interface ContactFormProps {
  onSubmit?: (data: FormData) => Promise<void>
  className?: string
  email?: string
  linkedinUrl?: string
  githubUrl?: string
}

export default function ContactForm({
  onSubmit,
  className = "",
  email = "hello@example.com",
  linkedinUrl = "https://linkedin.com/in/example",
  githubUrl = "https://github.com/example"
}: ContactFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isCopied, setIsCopied] = useState(false)

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
    },
  })

  const handleSubmit = async (data: FormData) => {
    setIsSubmitting(true)
    setIsSubmitted(false)

    try {
      if (onSubmit) {
        await onSubmit(data)
      } else {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 2000))
      }
      
      toast.success("Message sent successfully!", {
        description: "Thanks for reaching out. I'll get back to you soon."
      })
      
      form.reset()
      setIsSubmitted(true)
      
      // Clear success state after 3 seconds
      setTimeout(() => setIsSubmitted(false), 3000)
    } catch (error) {
      toast.error("Failed to send message", {
        description: "Please try again or contact me directly via email."
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email)
      setIsCopied(true)
      toast.success("Email copied to clipboard!")
      setTimeout(() => setIsCopied(false), 2000)
    } catch (error) {
      toast.error("Failed to copy email")
    }
  }

  return (
    <Card className={`bg-card border-border ${className}`}>
      <CardHeader>
        <CardTitle className="font-heading text-2xl">Get in Touch</CardTitle>
        <p className="text-muted-foreground">
          Have a project in mind? Let&apos;s discuss how we can work together.
        </p>
      </CardHeader>
      <CardContent>
        <div className="grid gap-8 lg:grid-cols-2">
          {/* Contact Form */}
          <div className="space-y-6">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Name *</FormLabel>
                        <FormControl>
                          <Input 
                            placeholder="Your name" 
                            {...field}
                            className="bg-input border-border focus:ring-ring"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email *</FormLabel>
                        <FormControl>
                          <Input 
                            type="email"
                            placeholder="your@email.com" 
                            {...field}
                            className="bg-input border-border focus:ring-ring"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                
                <FormField
                  control={form.control}
                  name="subject"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Subject</FormLabel>
                      <FormControl>
                        <Input 
                          placeholder="What's this about?" 
                          {...field}
                          className="bg-input border-border focus:ring-ring"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Message *</FormLabel>
                      <FormControl>
                        <Textarea 
                          placeholder="Tell me about your project..."
                          rows={5}
                          {...field}
                          className="bg-input border-border focus:ring-ring resize-none"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                
                <div className="flex items-center gap-3">
                  <Button 
                    type="submit" 
                    disabled={isSubmitting}
                    className="bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="mr-2 h-4 w-4" />
                        Send Message
                      </>
                    )}
                  </Button>
                  
                  {isSubmitted && (
                    <div 
                      className="flex items-center gap-2 text-sm text-green-500"
                      role="status"
                      aria-live="polite"
                    >
                      <Check className="h-4 w-4" />
                      <span>Message sent!</span>
                    </div>
                  )}
                </div>
              </form>
            </Form>
          </div>

          {/* Quick Contact Info */}
          <div className="space-y-6">
            <div>
              <h3 className="font-heading text-lg font-semibold mb-4">Quick Contact</h3>
              <div className="space-y-3">
                {/* Email with copy functionality */}
                <div className="flex items-center gap-2">
                  <Badge 
                    variant="secondary" 
                    className="bg-secondary/50 hover:bg-secondary/70 cursor-pointer transition-colors"
                    onClick={handleCopyEmail}
                  >
                    <Mail className="mr-2 h-3 w-3" />
                    {email}
                    {isCopied ? (
                      <Check className="ml-2 h-3 w-3 text-green-500" />
                    ) : (
                      <Copy className="ml-2 h-3 w-3" />
                    )}
                  </Badge>
                </div>
                
                {/* Social Links */}
                <div className="flex flex-wrap gap-2">
                  <Badge 
                    variant="outline" 
                    className="border-border hover:bg-secondary/30 cursor-pointer transition-colors"
                    onClick={() => window.open(linkedinUrl, '_blank')}
                  >
                    <Linkedin className="mr-2 h-3 w-3" />
                    LinkedIn
                  </Badge>
                  <Badge 
                    variant="outline" 
                    className="border-border hover:bg-secondary/30 cursor-pointer transition-colors"
                    onClick={() => window.open(githubUrl, '_blank')}
                  >
                    <Github className="mr-2 h-3 w-3" />
                    GitHub
                  </Badge>
                </div>
              </div>
            </div>
            
            <div className="space-y-4 text-sm text-muted-foreground">
              <p>
                <strong className="text-foreground">Response Time:</strong><br />
                Usually within 24 hours
              </p>
              <p>
                <strong className="text-foreground">Availability:</strong><br />
                Open to new projects and collaborations
              </p>
              <p>
                <strong className="text-foreground">Location:</strong><br />
                Available for remote work worldwide
              </p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}