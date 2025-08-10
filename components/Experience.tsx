"use client"

import { useEffect, useRef, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, MapPin, Users, TrendingUp, Award } from "lucide-react"

export default function Experience() {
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

  const experiences = [
    {
      title: "Technical Youth Trainer",
      company: "Magic Bus India Foundation",
      location: "Mumbai, India",
      period: "Oct 2024 - Present",
      type: "Full-time",
      description:
        "Leading web development training programs for youth, focusing on practical skills and industry-relevant technologies.",
      achievements: [
        "Guided 45+ participants in web designing and development",
        "Achieved 25% improvement in hands-on application skills",
        "Developed comprehensive curriculum for HTML, CSS, JavaScript, and React",
        "Conducted workshops on modern web development practices",
        "Mentored students in building real-world projects",
      ],
      skills: ["Web Development", "Training", "Curriculum Development", "Mentoring", "Project Management"],
      color: "border-teal-500",
      bgColor: "bg-teal-50 dark:bg-teal-900/20",
    },
    {
      title: "Cloud Computing Intern",
      company: "RJ College Computer Literacy Program",
      location: "Mumbai, India",
      period: "2024",
      type: "Internship",
      description:
        "Specialized in cloud computing technologies and DevOps practices, with focus on AWS services and automation.",
      achievements: [
        "Implemented AWS infrastructure solutions using EC2, S3, and CloudWatch",
        "Developed CI/CD pipelines for automated deployment",
        "Created monitoring and alerting systems for cloud applications",
        "Delivered training sessions on cloud computing fundamentals",
        "Assisted in migrating legacy applications to cloud platforms",
      ],
      skills: ["AWS", "Cloud Computing", "DevOps", "CI/CD", "Infrastructure as Code"],
      color: "border-blue-500",
      bgColor: "bg-blue-50 dark:bg-blue-900/20",
    },
    {
      title: "Technical Instructor",
      company: "RJ College Computer Literacy Program",
      location: "Mumbai, India",
      period: "2023 - 2024",
      type: "Part-time",
      description:
        "Instructed students in various programming languages and web technologies, focusing on practical application and project-based learning.",
      achievements: [
        "Taught programming fundamentals to 100+ students",
        "Developed hands-on coding exercises and projects",
        "Improved student engagement through interactive learning methods",
        "Created assessment frameworks for skill evaluation",
        "Collaborated with faculty to enhance curriculum effectiveness",
      ],
      skills: ["Teaching", "Programming", "Curriculum Design", "Student Assessment", "Educational Technology"],
      color: "border-purple-500",
      bgColor: "bg-purple-50 dark:bg-purple-900/20",
    },
  ]

  return (
    <section id="experience" ref={sectionRef} className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-50 dark:bg-slate-800/50">
      <div className="max-w-6xl mx-auto">
        <div
          className={`transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <h2 className="text-3xl sm:text-4xl font-bold font-plus-jakarta text-center text-slate-800 dark:text-white mb-4">
            Professional Experience
          </h2>
          <div className="w-20 h-1 bg-teal-600 mx-auto mb-12"></div>

          {/* Timeline */}
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-4 md:left-1/2 transform md:-translate-x-px top-0 bottom-0 w-0.5 bg-teal-200 dark:bg-teal-800"></div>

            {experiences.map((exp, index) => (
              <div
                key={exp.title}
                className={`relative flex items-center mb-12 ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Timeline dot */}
                <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 w-4 h-4 bg-teal-600 rounded-full border-4 border-white dark:border-slate-900 z-10"></div>

                {/* Content */}
                <div className={`w-full md:w-1/2 ${index % 2 === 0 ? "md:pr-8" : "md:pl-8"} ml-12 md:ml-0`}>
                  <Card
                    className={`${exp.color} border-l-4 hover:shadow-xl transition-all duration-300 ${exp.bgColor} ${
                      isVisible ? "animate-fade-in-up" : ""
                    }`}
                    style={{ animationDelay: `${index * 200}ms` }}
                  >
                    <CardContent className="p-6">
                      <div className="flex flex-wrap items-center gap-2 mb-3">
                        <Badge variant="secondary" className="text-xs">
                          {exp.type}
                        </Badge>
                        <div className="flex items-center text-sm text-slate-600 dark:text-slate-300">
                          <Calendar className="h-4 w-4 mr-1" />
                          {exp.period}
                        </div>
                      </div>

                      <h3 className="text-xl font-bold text-slate-800 dark:text-white mb-1">{exp.title}</h3>

                      <div className="flex items-center text-teal-600 font-semibold mb-2">
                        <span>{exp.company}</span>
                      </div>

                      <div className="flex items-center text-sm text-slate-600 dark:text-slate-300 mb-4">
                        <MapPin className="h-4 w-4 mr-1" />
                        {exp.location}
                      </div>

                      <p className="text-slate-600 dark:text-slate-300 mb-4 leading-relaxed">{exp.description}</p>

                      {/* Achievements */}
                      <div className="mb-4">
                        <h4 className="font-semibold text-slate-800 dark:text-white mb-2 flex items-center">
                          <Award className="h-4 w-4 mr-2 text-teal-600" />
                          Key Achievements
                        </h4>
                        <ul className="space-y-1">
                          {exp.achievements.map((achievement, i) => (
                            <li key={i} className="text-sm text-slate-600 dark:text-slate-300 flex items-start">
                              <span className="text-teal-600 mr-2">•</span>
                              {achievement}
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Skills */}
                      <div className="flex flex-wrap gap-2">
                        {exp.skills.map((skill) => (
                          <Badge
                            key={skill}
                            variant="outline"
                            className="text-xs hover:bg-teal-100 hover:border-teal-300 dark:hover:bg-teal-900/20 transition-colors"
                          >
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            ))}
          </div>

          {/* Training Impact Stats */}
          <div className="mt-16">
            <h3 className="text-2xl font-semibold text-center text-slate-800 dark:text-white mb-8">Training Impact</h3>

            <div className="grid md:grid-cols-3 gap-6">
              <Card className="text-center hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-6">
                  <div className="bg-teal-100 dark:bg-teal-900 p-3 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                    <Users className="h-8 w-8 text-teal-600" />
                  </div>
                  <h4 className="text-3xl font-bold text-slate-800 dark:text-white mb-2">45+</h4>
                  <p className="text-slate-600 dark:text-slate-300">Participants Trained</p>
                </CardContent>
              </Card>

              <Card className="text-center hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-6">
                  <div className="bg-blue-100 dark:bg-blue-900 p-3 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                    <TrendingUp className="h-8 w-8 text-blue-600" />
                  </div>
                  <h4 className="text-3xl font-bold text-slate-800 dark:text-white mb-2">25%</h4>
                  <p className="text-slate-600 dark:text-slate-300">Skill Improvement</p>
                </CardContent>
              </Card>

              <Card className="text-center hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-6">
                  <div className="bg-purple-100 dark:bg-purple-900 p-3 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                    <Award className="h-8 w-8 text-purple-600" />
                  </div>
                  <h4 className="text-3xl font-bold text-slate-800 dark:text-white mb-2">100+</h4>
                  <p className="text-slate-600 dark:text-slate-300">Students Instructed</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
