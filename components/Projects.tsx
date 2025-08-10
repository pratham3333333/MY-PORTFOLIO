"use client"

import { useEffect, useRef, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ExternalLink, Github, Cloud, Code, Zap, Database, MousePointer, Layout } from "lucide-react"

export default function Projects() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const projects = [
    {
      title: "Static Website Deployment and Monitoring on AWS",
      description:
        "Complete AWS infrastructure setup with EC2, S3, CloudWatch monitoring, and Load Balancer configuration for high-availability web hosting.",
      tech: ["AWS EC2", "S3", "CloudWatch", "Load Balancer", "Route 53"],
      icon: Cloud,
      color: "text-orange-600",
      bgColor: "bg-orange-100 dark:bg-orange-900",
      image: "/placeholder.svg?height=200&width=300",
      github: "#",
      demo: "#",
    },
    {
      title: "Automated CI/CD Pipeline for Website Deployment",
      description:
        "End-to-end automation pipeline using Jenkins, Docker, and AWS CodePipeline for seamless deployment and continuous integration.",
      tech: ["Jenkins", "Docker", "AWS CodePipeline", "GitHub Actions", "Shell Scripting"],
      icon: Zap,
      color: "text-green-600",
      bgColor: "bg-green-100 dark:bg-green-900",
      image: "/placeholder.svg?height=200&width=300",
      github: "#",
      demo: "#",
    },
    {
      title: "CSS Animation Components",
      description:
        "Collection of reusable CSS animation components with smooth transitions, hover effects, and interactive elements for modern web applications.",
      tech: ["CSS3", "JavaScript", "HTML5", "Animations"],
      icon: Layout,
      color: "text-purple-600",
      bgColor: "bg-purple-100 dark:bg-purple-900",
      image: "/placeholder.svg?height=200&width=300",
      github: "#",
      demo: "#",
    },
    {
      title: "Interactive Learning Page",
      description:
        "Real-time code editor with live preview functionality, allowing users to write HTML, CSS, and JavaScript with instant visual feedback.",
      tech: ["React", "CodeMirror", "JavaScript", "CSS3"],
      icon: Code,
      color: "text-blue-600",
      bgColor: "bg-blue-100 dark:bg-blue-900",
      image: "/placeholder.svg?height=200&width=300",
      github: "#",
      demo: "#",
    },
    {
      title: "To-Do List with Drag-and-Drop",
      description:
        "Feature-rich task management application with drag-and-drop functionality, local storage, and intuitive user interface.",
      tech: ["React", "JavaScript", "Local Storage", "CSS3"],
      icon: Database,
      color: "text-teal-600",
      bgColor: "bg-teal-100 dark:bg-teal-900",
      image: "/placeholder.svg?height=200&width=300",
      github: "#",
      demo: "#",
    },
    {
      title: "Mouse Cursor Followers",
      description:
        "Creative interactive elements that follow mouse movement with smooth animations and customizable effects for enhanced user experience.",
      tech: ["JavaScript", "CSS3", "HTML5", "Canvas API"],
      icon: MousePointer,
      color: "text-pink-600",
      bgColor: "bg-pink-100 dark:bg-pink-900",
      image: "/placeholder.svg?height=200&width=300",
      github: "#",
      demo: "#",
    },
  ]

  return (
    <section id="projects" ref={sectionRef} className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div
          className={`transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <h2 className="text-3xl sm:text-4xl font-bold font-plus-jakarta text-center text-slate-800 dark:text-white mb-4">
            Featured Projects
          </h2>
          <div className="w-20 h-1 bg-teal-600 mx-auto mb-12"></div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <Card
                key={project.title}
                className={`group hover:shadow-2xl transition-all duration-500 transform hover:scale-105 overflow-hidden ${
                  isVisible ? "animate-fade-in-up" : ""
                }`}
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <div className="relative overflow-hidden">
                  <img
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className={`absolute top-4 left-4 p-2 rounded-lg ${project.bgColor}`}>
                    <project.icon className={`h-5 w-5 ${project.color}`} />
                  </div>
                </div>

                <CardHeader>
                  <CardTitle className="text-lg font-semibold text-slate-800 dark:text-white group-hover:text-teal-600 transition-colors">
                    {project.title}
                  </CardTitle>
                </CardHeader>

                <CardContent className="space-y-4">
                  <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">{project.description}</p>

                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <Badge
                        key={tech}
                        variant="secondary"
                        className="text-xs hover:bg-teal-100 hover:text-teal-800 dark:hover:bg-teal-900 dark:hover:text-teal-200 transition-colors"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex space-x-3 pt-4">
                    <Button
                      variant="outline"
                      size="sm"
                      className="flex-1 hover:bg-teal-50 hover:border-teal-300 dark:hover:bg-teal-900/20 bg-transparent"
                      asChild
                    >
                      <a href={project.github} target="_blank" rel="noopener noreferrer">
                        <Github className="h-4 w-4 mr-2" />
                        Code
                      </a>
                    </Button>
                    <Button size="sm" className="flex-1 bg-teal-600 hover:bg-teal-700" asChild>
                      <a href={project.demo} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="h-4 w-4 mr-2" />
                        Demo
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* AWS Architecture Diagram */}
          <div className="mt-16">
            <Card className="max-w-4xl mx-auto">
              <CardHeader>
                <CardTitle className="text-center text-slate-800 dark:text-white">
                  AWS Infrastructure Architecture
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-center">
                  <img
                    src="/placeholder.svg?height=300&width=600"
                    alt="AWS Architecture Diagram"
                    className="w-full max-w-2xl mx-auto rounded-lg shadow-lg"
                    loading="lazy"
                  />
                  <p className="mt-4 text-slate-600 dark:text-slate-300">
                    Complete AWS setup with EC2 instances, S3 storage, CloudWatch monitoring, and Application Load
                    Balancer for high availability and scalability.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
