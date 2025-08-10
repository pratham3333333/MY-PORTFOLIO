import type React from "react"
import type { Metadata } from "next"
import { Inter, Plus_Jakarta_Sans } from "next/font/google"
import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import { Toaster } from "@/components/ui/toaster"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Pratham Brijendra Dubey - Technical Youth Trainer & AWS Cloud Practitioner",
  description:
    "Portfolio of Pratham Brijendra Dubey, Technical Youth Trainer specializing in Web Development, Cloud Computing, and DevOps. AWS Certified Cloud Practitioner with expertise in React, JavaScript, and CI/CD pipelines.",
  keywords:
    "Pratham Dubey, Technical Trainer, Web Developer, AWS Cloud Practitioner, React Developer, DevOps, CI/CD, Mumbai",
  authors: [{ name: "Pratham Brijendra Dubey" }],
  creator: "Pratham Brijendra Dubey",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://prathamdubey.vercel.app",
    title: "Pratham Brijendra Dubey - Technical Youth Trainer",
    description:
      "Portfolio showcasing web development projects, cloud computing expertise, and technical training experience.",
    siteName: "Pratham Dubey Portfolio",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Pratham Brijendra Dubey Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pratham Brijendra Dubey - Technical Youth Trainer",
    description: "Portfolio showcasing web development projects and cloud computing expertise.",
    images: ["/og-image.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
    generator: 'v0.dev'
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Pratham Brijendra Dubey",
              jobTitle: "Technical Youth Trainer",
              description: "Technical Youth Trainer specializing in Web Development and Cloud Computing",
              url: "https://prathamdubey.vercel.app",
              email: "prathamdubey476@gmail.com",
              telephone: "+91-9892108662",
              address: {
                "@type": "PostalAddress",
                addressLocality: "Ghatkopar",
                addressRegion: "Mumbai",
                addressCountry: "IN",
              },
              sameAs: [
                "https://www.linkedin.com/in/prathamdubey-cloud-devops-web",
                "https://pratham3333333.github.io/Portfolio/",
              ],
              alumniOf: {
                "@type": "CollegeOrUniversity",
                name: "Ramniranjan Jhunjhunwala College",
              },
              hasCredential: {
                "@type": "EducationalOccupationalCredential",
                name: "AWS Certified Cloud Practitioner",
                credentialCategory: "Professional Certification",
              },
            }),
          }}
        />
      </head>
      <body className={`${inter.variable} ${plusJakarta.variable} font-sans antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="light" enableSystem disableTransitionOnChange={false}>
          <Navbar />
          {children}
          <Footer />
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  )
}
