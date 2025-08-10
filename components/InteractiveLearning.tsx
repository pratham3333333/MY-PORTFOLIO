"use client"

import { useEffect, useRef, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Play, Code, Eye } from "lucide-react"

export default function InteractiveLearning() {
  const [isVisible, setIsVisible] = useState(false)
  const [activeTab, setActiveTab] = useState("html")
  const [code, setCode] = useState({
    html: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Interactive Learning</title>
</head>
<body>
    <div class="container">
        <h1>Welcome to Interactive Learning</h1>
        <p>Edit the code and see live changes!</p>
        <button onclick="changeColor()">Change Color</button>
    </div>
</body>
</html>`,
    css: `.container {
    max-width: 800px;
    margin: 0 auto;
    padding: 20px;
    font-family: Arial, sans-serif;
    text-align: center;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    border-radius: 10px;
    box-shadow: 0 10px 30px rgba(0,0,0,0.3);
}

h1 {
    font-size: 2.5em;
    margin-bottom: 20px;
    animation: fadeInUp 1s ease-out;
}

p {
    font-size: 1.2em;
    margin-bottom: 30px;
    opacity: 0.9;
}

button {
    background: #ff6b6b;
    color: white;
    border: none;
    padding: 15px 30px;
    font-size: 1.1em;
    border-radius: 25px;
    cursor: pointer;
    transition: all 0.3s ease;
}

button:hover {
    background: #ff5252;
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(255,107,107,0.4);
}

@keyframes fadeInUp {
    from {
        opacity: 0;
        transform: translateY(30px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}`,
    js: `function changeColor() {
    const container = document.querySelector('.container');
    const colors = [
        'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
        'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
        'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
        'linear-gradient(135deg, #fa709a 0%, #fee140 100%)'
    ];
    
    const randomColor = colors[Math.floor(Math.random() * colors.length)];
    container.style.background = randomColor;
    
    // Add a fun animation
    container.style.transform = 'scale(1.05)';
    setTimeout(() => {
        container.style.transform = 'scale(1)';
    }, 200);
}

// Add some interactive features
document.addEventListener('DOMContentLoaded', function() {
    const button = document.querySelector('button');
    
    button.addEventListener('mouseenter', function() {
        this.textContent = 'Click me! 🎨';
    });
    
    button.addEventListener('mouseleave', function() {
        this.textContent = 'Change Color';
    });
});`,
  })

  const sectionRef = useRef<HTMLElement>(null)
  const iframeRef = useRef<HTMLIFrameElement>(null)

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

  const updatePreview = () => {
    if (iframeRef.current) {
      const iframe = iframeRef.current
      const doc = iframe.contentDocument || iframe.contentWindow?.document
      if (doc) {
        const fullCode = `
          ${code.html}
          <style>${code.css}</style>
          <script>${code.js}</script>
        `
        doc.open()
        doc.write(fullCode)
        doc.close()
      }
    }
  }

  useEffect(() => {
    const timer = setTimeout(updatePreview, 500)
    return () => clearTimeout(timer)
  }, [code])

  const handleCodeChange = (value: string) => {
    setCode((prev) => ({
      ...prev,
      [activeTab]: value,
    }))
  }

  return (
    <section
      id="interactive-learning"
      ref={sectionRef}
      className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-50 dark:bg-slate-800/50"
    >
      <div className="max-w-7xl mx-auto">
        <div
          className={`transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <h2 className="text-3xl sm:text-4xl font-bold font-plus-jakarta text-center text-slate-800 dark:text-white mb-4">
            Interactive Learning Experience
          </h2>
          <div className="w-20 h-1 bg-teal-600 mx-auto mb-12"></div>

          <div className="grid lg:grid-cols-2 gap-8">
            {/* Code Editor */}
            <Card className="overflow-hidden">
              <CardHeader>
                <CardTitle className="flex items-center text-slate-800 dark:text-white">
                  <Code className="h-5 w-5 mr-2 text-teal-600" />
                  Live Code Editor
                </CardTitle>
                <div className="flex space-x-2">
                  {["html", "css", "js"].map((tab) => (
                    <Button
                      key={tab}
                      variant={activeTab === tab ? "default" : "outline"}
                      size="sm"
                      onClick={() => setActiveTab(tab)}
                      className={activeTab === tab ? "bg-teal-600 hover:bg-teal-700" : ""}
                    >
                      {tab.toUpperCase()}
                    </Button>
                  ))}
                </div>
              </CardHeader>
              <CardContent className="p-0">
                <textarea
                  value={code[activeTab as keyof typeof code]}
                  onChange={(e) => handleCodeChange(e.target.value)}
                  className="w-full h-96 p-4 font-mono text-sm bg-slate-900 text-green-400 border-none resize-none focus:outline-none"
                  placeholder={`Enter your ${activeTab.toUpperCase()} code here...`}
                />
              </CardContent>
            </Card>

            {/* Live Preview */}
            <Card className="overflow-hidden">
              <CardHeader>
                <CardTitle className="flex items-center text-slate-800 dark:text-white">
                  <Eye className="h-5 w-5 mr-2 text-teal-600" />
                  Live Preview
                </CardTitle>
                <Button onClick={updatePreview} size="sm" className="bg-teal-600 hover:bg-teal-700">
                  <Play className="h-4 w-4 mr-2" />
                  Run Code
                </Button>
              </CardHeader>
              <CardContent className="p-0">
                <iframe
                  ref={iframeRef}
                  className="w-full h-96 border-none bg-white"
                  title="Live Preview"
                  sandbox="allow-scripts"
                />
              </CardContent>
            </Card>
          </div>

          {/* Features */}
          <div className="mt-12 grid md:grid-cols-3 gap-6">
            <Card className="text-center hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-6">
                <div className="bg-blue-100 dark:bg-blue-900 p-3 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <Code className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="text-lg font-semibold text-slate-800 dark:text-white mb-2">Real-time Editing</h3>
                <p className="text-slate-600 dark:text-slate-300 text-sm">
                  See your changes instantly as you type with live code preview
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-6">
                <div className="bg-teal-100 dark:bg-teal-900 p-3 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <Play className="h-8 w-8 text-teal-600" />
                </div>
                <h3 className="text-lg font-semibold text-slate-800 dark:text-white mb-2">Interactive Learning</h3>
                <p className="text-slate-600 dark:text-slate-300 text-sm">
                  Learn by doing with hands-on coding exercises and examples
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover:shadow-lg transition-shadow duration-300">
              <CardContent className="p-6">
                <div className="bg-purple-100 dark:bg-purple-900 p-3 rounded-full w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                  <Eye className="h-8 w-8 text-purple-600" />
                </div>
                <h3 className="text-lg font-semibold text-slate-800 dark:text-white mb-2">Visual Feedback</h3>
                <p className="text-slate-600 dark:text-slate-300 text-sm">
                  Immediate visual feedback helps understand code behavior
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
