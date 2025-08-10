"use client"

import { useEffect, useRef, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Award, ExternalLink, Calendar, CheckCircle } from "lucide-react"

export default function Certifications() {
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

  return (
    <section id="certifications" ref={sectionRef} className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div
          className={`transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <h2 className="text-3xl sm:text-4xl font-bold font-plus-jakarta text-center text-slate-800 dark:text-white mb-4">
            Certifications & Education
          </h2>
          <div className="w-20 h-1 bg-teal-600 mx-auto mb-12"></div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* AWS Certification */}
            <Card className="border-l-4 border-l-orange-500 hover:shadow-xl transition-all duration-300 transform hover:scale-105 bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20">
              <CardHeader>
                <div className="flex items-center space-x-4">
                  <div className="bg-orange-100 dark:bg-orange-900 p-3 rounded-full">
                    <Award className="h-8 w-8 text-orange-600" />
                  </div>
                  <div>
                    <CardTitle className="text-xl text-slate-800 dark:text-white">
                      AWS Certified Cloud Practitioner
                    </CardTitle>
                    <div className="flex items-center mt-2">
                      <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                      <span className="text-sm text-green-600 font-semibold">Verified</span>
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-slate-600 dark:text-slate-300">
                  Foundational understanding of AWS Cloud concepts, services, security, architecture, pricing, and
                  support to build overall AWS Cloud knowledge.
                </p>

                <div className="space-y-2">
                  <div className="flex items-center text-sm text-slate-600 dark:text-slate-300">
                    <Calendar className="h-4 w-4 mr-2" />
                    <span>Issued: 2024</span>
                  </div>
                  <div className="text-sm text-slate-600 dark:text-slate-300">
                    <strong>Credential ID:</strong> c3b0ccd2-1199-40ca-bcb0-28d8dc1d653e
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {["AWS Cloud", "Cloud Computing", "Cloud Security", "AWS Services", "Cloud Architecture"].map(
                    (skill) => (
                      <Badge key={skill} variant="secondary" className="text-xs">
                        {skill}
                      </Badge>
                    ),
                  )}
                </div>

                <Button
                  variant="outline"
                  className="w-full hover:bg-orange-50 hover:border-orange-300 dark:hover:bg-orange-900/20 bg-transparent"
                  asChild
                >
                  <a href="https://aws.amazon.com/verification" target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="h-4 w-4 mr-2" />
                    Verify Credential
                  </a>
                </Button>
              </CardContent>
            </Card>

            {/* Education */}
            <Card className="border-l-4 border-l-blue-500 hover:shadow-xl transition-all duration-300 transform hover:scale-105 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20">
              <CardHeader>
                <div className="flex items-center space-x-4">
                  <div className="bg-blue-100 dark:bg-blue-900 p-3 rounded-full">
                    <Award className="h-8 w-8 text-blue-600" />
                  </div>
                  <div>
                    <CardTitle className="text-xl text-slate-800 dark:text-white">
                      Bachelor of Information Technology
                    </CardTitle>
                    <p className="text-blue-600 font-semibold mt-1">Ramniranjan Jhunjhunwala College</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-slate-600 dark:text-slate-300">
                  Comprehensive study of information technology, software development, database management, networking,
                  and modern computing technologies.
                </p>

                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-600 dark:text-slate-300">CGPA</span>
                    <span className="text-lg font-bold text-blue-600">8.4 / 10.0</span>
                  </div>
                  <div className="w-full bg-slate-200 dark:bg-slate-700 rounded-full h-2">
                    <div className="bg-gradient-to-r from-blue-500 to-blue-600 h-2 rounded-full w-[84%]"></div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {[
                    "Software Development",
                    "Database Management",
                    "Networking",
                    "Web Technologies",
                    "Data Structures",
                  ].map((subject) => (
                    <Badge key={subject} variant="secondary" className="text-xs">
                      {subject}
                    </Badge>
                  ))}
                </div>

                <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg">
                  <h4 className="font-semibold text-slate-800 dark:text-white mb-2">Key Coursework</h4>
                  <ul className="text-sm text-slate-600 dark:text-slate-300 space-y-1">
                    <li>• Object-Oriented Programming</li>
                    <li>• Web Development Technologies</li>
                    <li>• Database Management Systems</li>
                    <li>• Computer Networks & Security</li>
                    <li>• Software Engineering Principles</li>
                  </ul>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Additional Achievements */}
          <div className="mt-12">
            <h3 className="text-2xl font-semibold text-center text-slate-800 dark:text-white mb-8">
              Professional Development
            </h3>

            <div className="grid md:grid-cols-3 gap-6">
              <Card className="text-center hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-6">
                  <div className="bg-teal-100 dark:bg-teal-900 p-3 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                    <Award className="h-8 w-8 text-teal-600" />
                  </div>
                  <h4 className="text-lg font-semibold text-slate-800 dark:text-white mb-2">Technical Training</h4>
                  <p className="text-slate-600 dark:text-slate-300 text-sm">
                    Specialized in web development and cloud computing instruction
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-6">
                  <div className="bg-purple-100 dark:bg-purple-900 p-3 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                    <CheckCircle className="h-8 w-8 text-purple-600" />
                  </div>
                  <h4 className="text-lg font-semibold text-slate-800 dark:text-white mb-2">Industry Recognition</h4>
                  <p className="text-slate-600 dark:text-slate-300 text-sm">
                    AWS certified professional with proven track record
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-6">
                  <div className="bg-amber-100 dark:bg-amber-900 p-3 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                    <ExternalLink className="h-8 w-8 text-amber-600" />
                  </div>
                  <h4 className="text-lg font-semibold text-slate-800 dark:text-white mb-2">Continuous Learning</h4>
                  <p className="text-slate-600 dark:text-slate-300 text-sm">
                    Committed to staying updated with latest technologies
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
