"use client"

import { useEffect, useState } from "react"
import { ArrowDown, Download, Mail, Github, Linkedin } from "lucide-react"
import { Button } from "@/components/ui/button"
import AnimatedBackground from "@/components/AnimatedBackground"

export default function Hero() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const scrollToProjects = () => {
    document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" })
  }

  const scrollToContact = () => {
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" })
  }

  if (!mounted) return null

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <AnimatedBackground />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="animate-fade-in-up">
          {/* Profile Image */}
          <div className="mb-8">
            <div className="w-32 h-32 mx-auto rounded-full bg-gradient-to-br from-teal-400 to-blue-500 p-1 animate-pulse-slow">
              <img
                src="/placeholder.svg?height=128&width=128"
                alt="Pratham Brijendra Dubey"
                className="w-full h-full rounded-full object-cover bg-white"
                loading="eager"
              />
            </div>
          </div>

          {/* Name and Title */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold font-plus-jakarta text-slate-800 dark:text-white mb-4">
            Pratham Brijendra Dubey
          </h1>

          <h2 className="text-xl sm:text-2xl lg:text-3xl text-teal-600 dark:text-teal-400 font-semibold mb-6">
            Technical Youth Trainer
          </h2>

          {/* Summary */}
          <p className="text-lg sm:text-xl text-slate-600 dark:text-slate-300 mb-8 max-w-2xl mx-auto leading-relaxed">
            AWS Certified Cloud Practitioner specializing in Web Development, Cloud Computing, and DevOps. Passionate
            about training the next generation of developers.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Button
              onClick={scrollToProjects}
              size="lg"
              className="bg-teal-600 hover:bg-teal-700 text-white px-8 py-3 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
            >
              View Projects
            </Button>

            <Button
              variant="outline"
              size="lg"
              className="border-2 border-teal-600 text-teal-600 hover:bg-teal-600 hover:text-white px-8 py-3 text-lg font-semibold rounded-xl transition-all duration-300 transform hover:scale-105 bg-transparent"
              asChild
            >
              <a href="/resume.pdf" download="Pratham_Dubey_Resume.pdf">
                <Download className="mr-2 h-5 w-5" />
                Download Resume
              </a>
            </Button>

            <Button
              onClick={scrollToContact}
              variant="ghost"
              size="lg"
              className="text-slate-700 dark:text-slate-300 hover:text-teal-600 dark:hover:text-teal-400 px-8 py-3 text-lg font-semibold rounded-xl transition-all duration-300"
            >
              <Mail className="mr-2 h-5 w-5" />
              Contact Me
            </Button>
          </div>

          {/* Social Links */}
          <div className="flex justify-center space-x-6 mb-12">
            <a
              href="https://www.linkedin.com/in/prathamdubey-cloud-devops-web"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-600 dark:text-slate-400 hover:text-teal-600 dark:hover:text-teal-400 transition-colors transform hover:scale-110"
              aria-label="LinkedIn Profile"
            >
              <Linkedin className="h-6 w-6" />
            </a>
            <a
              href="https://pratham3333333.github.io/Portfolio/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-600 dark:text-slate-400 hover:text-teal-600 dark:hover:text-teal-400 transition-colors transform hover:scale-110"
              aria-label="GitHub Profile"
            >
              <Github className="h-6 w-6" />
            </a>
          </div>

          {/* Scroll Indicator */}
          <div className="animate-bounce">
            <button
              onClick={() => document.querySelector("#about")?.scrollIntoView({ behavior: "smooth" })}
              className="text-slate-400 hover:text-teal-600 transition-colors"
              aria-label="Scroll to About section"
            >
              <ArrowDown className="h-8 w-8 mx-auto" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
