"use client"

import { useEffect, useRef, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { GraduationCap, Briefcase, MapPin, Calendar } from "lucide-react"

export default function About() {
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
    <section id="about" ref={sectionRef} className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div
          className={`transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <h2 className="text-3xl sm:text-4xl font-bold font-plus-jakarta text-center text-slate-800 dark:text-white mb-4">
            About Me
          </h2>
          <div className="w-20 h-1 bg-teal-600 mx-auto mb-12"></div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* About Text */}
            <div className="space-y-6">
              <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
                I'm a recent IT graduate and AWS Certified Cloud Practitioner with a passion for technology education
                and cloud computing. Currently serving as a Technical Youth Trainer at Magic Bus India Foundation, I
                specialize in web development and cloud technologies.
              </p>

              <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
                My expertise spans across modern web development frameworks like React and JavaScript, cloud platforms
                including AWS, and DevOps practices with CI/CD pipelines. I'm dedicated to sharing knowledge and helping
                others build their technical skills.
              </p>

              <div className="flex items-center space-x-2 text-slate-600 dark:text-slate-300">
                <MapPin className="h-5 w-5 text-teal-600" />
                <span>Ghatkopar, Mumbai, India</span>
              </div>

              <div className="flex items-center space-x-2 text-slate-600 dark:text-slate-300">
                <Calendar className="h-5 w-5 text-teal-600" />
                <span>Born June 1, 2003</span>
              </div>
            </div>

            {/* Timeline Cards */}
            <div className="space-y-6">
              <Card className="border-l-4 border-l-teal-600 hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className="bg-teal-100 dark:bg-teal-900 p-2 rounded-lg">
                      <Briefcase className="h-6 w-6 text-teal-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-800 dark:text-white mb-1">Technical Youth Trainer</h3>
                      <p className="text-teal-600 font-medium mb-2">Magic Bus India Foundation</p>
                      <p className="text-sm text-slate-600 dark:text-slate-300 mb-2">Oct 2024 - Present</p>
                      <p className="text-slate-600 dark:text-slate-300">
                        Web Designing & Development training, guiding 45+ participants with 25% improvement in hands-on
                        application skills.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-blue-600 hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className="bg-blue-100 dark:bg-blue-900 p-2 rounded-lg">
                      <GraduationCap className="h-6 w-6 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-800 dark:text-white mb-1">
                        Bachelor of Information Technology
                      </h3>
                      <p className="text-blue-600 font-medium mb-2">Ramniranjan Jhunjhunwala College</p>
                      <p className="text-sm text-slate-600 dark:text-slate-300 mb-2">CGPA: 8.4</p>
                      <p className="text-slate-600 dark:text-slate-300">
                        Specialized in software development, cloud computing, and modern web technologies.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-l-4 border-l-amber-600 hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className="bg-amber-100 dark:bg-amber-900 p-2 rounded-lg">
                      <Briefcase className="h-6 w-6 text-amber-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-800 dark:text-white mb-1">
                        Cloud Computing Intern & Instructor
                      </h3>
                      <p className="text-amber-600 font-medium mb-2">RJ College Computer Literacy Program</p>
                      <p className="text-slate-600 dark:text-slate-300">
                        Delivered cloud computing training and hands-on workshops on AWS services and DevOps practices.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
