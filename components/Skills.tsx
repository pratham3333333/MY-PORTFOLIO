"use client"

import { useEffect, useRef, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Code, Cloud, Settings, Terminal } from "lucide-react"

export default function Skills() {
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

  const skillCategories = [
    {
      title: "Frontend Development",
      icon: Code,
      color: "text-blue-600",
      bgColor: "bg-blue-100 dark:bg-blue-900",
      skills: ["React.js", "JavaScript", "HTML5", "CSS3", "Tailwind CSS", "WordPress", "Figma"],
    },
    {
      title: "Cloud & DevOps",
      icon: Cloud,
      color: "text-teal-600",
      bgColor: "bg-teal-100 dark:bg-teal-900",
      skills: ["AWS EC2", "AWS S3", "CloudWatch", "Load Balancer", "CodePipeline", "CI/CD", "Docker", "Jenkins"],
    },
    {
      title: "Tools & Platforms",
      icon: Settings,
      color: "text-purple-600",
      bgColor: "bg-purple-100 dark:bg-purple-900",
      skills: ["Git", "GitHub", "Vercel", "DockerHub", "VS Code", "Linux"],
    },
    {
      title: "Programming & Scripting",
      icon: Terminal,
      color: "text-amber-600",
      bgColor: "bg-amber-100 dark:bg-amber-900",
      skills: ["Python", "Shell Scripting", "Linux Commands", "Version Control"],
    },
  ]

  return (
    <section id="skills" ref={sectionRef} className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-50 dark:bg-slate-800/50">
      <div className="max-w-6xl mx-auto">
        <div
          className={`transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <h2 className="text-3xl sm:text-4xl font-bold font-plus-jakarta text-center text-slate-800 dark:text-white mb-4">
            Technical Skills
          </h2>
          <div className="w-20 h-1 bg-teal-600 mx-auto mb-12"></div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {skillCategories.map((category, index) => (
              <Card
                key={category.title}
                className={`hover:shadow-xl transition-all duration-300 transform hover:scale-105 ${
                  isVisible ? "animate-fade-in-up" : ""
                }`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardContent className="p-6">
                  <div className="text-center mb-4">
                    <div className={`inline-flex p-3 rounded-full ${category.bgColor} mb-3`}>
                      <category.icon className={`h-6 w-6 ${category.color}`} />
                    </div>
                    <h3 className="font-semibold text-slate-800 dark:text-white mb-4">{category.title}</h3>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <Badge
                        key={skill}
                        variant="secondary"
                        className="text-xs hover:bg-teal-100 hover:text-teal-800 dark:hover:bg-teal-900 dark:hover:text-teal-200 transition-colors cursor-default"
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Skill Bars */}
          <div className="mt-16">
            <h3 className="text-2xl font-semibold text-center text-slate-800 dark:text-white mb-8">
              Proficiency Levels
            </h3>

            <div className="max-w-4xl mx-auto space-y-6">
              {[
                { skill: "Web Development (HTML, CSS, JavaScript, React)", level: 90 },
                { skill: "AWS Cloud Services", level: 85 },
                { skill: "CI/CD & DevOps", level: 80 },
                { skill: "Python & Shell Scripting", level: 75 },
                { skill: "Technical Training & Mentoring", level: 95 },
              ].map((item, index) => (
                <div key={item.skill} className="space-y-2">
                  <div className="flex justify-between">
                    <span className="text-slate-700 dark:text-slate-300 font-medium">{item.skill}</span>
                    <span className="text-teal-600 font-semibold">{item.level}%</span>
                  </div>
                  <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2">
                    <div
                      className={`bg-gradient-to-r from-teal-500 to-blue-500 h-2 rounded-full transition-all duration-1000 ease-out ${
                        isVisible ? "animate-skill-bar" : "w-0"
                      }`}
                      style={{
                        width: isVisible ? `${item.level}%` : "0%",
                        animationDelay: `${index * 200}ms`,
                      }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
