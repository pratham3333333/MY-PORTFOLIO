# Pratham Brijendra Dubey - Portfolio Website

A modern, responsive portfolio website built with Next.js, TypeScript, and Tailwind CSS, showcasing the professional work and skills of Pratham Brijendra Dubey, Technical Youth Trainer and AWS Certified Cloud Practitioner.

## 🚀 Features

- **Modern Design**: Clean, professional UI with smooth animations and micro-interactions
- **Responsive**: Mobile-first design that works perfectly on all devices
- **Dark/Light Mode**: Toggle between themes with system preference detection
- **Interactive Learning**: Live code editor with real-time preview functionality
- **Performance Optimized**: Fast loading with image optimization and code splitting
- **SEO Friendly**: Comprehensive meta tags, structured data, and OpenGraph support
- **Accessible**: WCAG compliant with proper ARIA labels and keyboard navigation
- **CI/CD Ready**: GitHub Actions workflow for automated deployment

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui + Radix UI
- **Icons**: Lucide React
- **Fonts**: Inter + Plus Jakarta Sans
- **Deployment**: Vercel
- **CI/CD**: GitHub Actions

## 📁 Project Structure

\`\`\`
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── ui/              # shadcn/ui components
│   ├── About.tsx
│   ├── AnimatedBackground.tsx
│   ├── Certifications.tsx
│   ├── Contact.tsx
│   ├── Experience.tsx
│   ├── Footer.tsx
│   ├── Hero.tsx
│   ├── InteractiveLearning.tsx
│   ├── Navbar.tsx
│   ├── Projects.tsx
│   ├── Skills.tsx
│   └── theme-provider.tsx
├── public/
│   ├── resume.pdf
│   └── og-image.jpg
├── .github/workflows/
│   └── deploy.yml
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── README.md
\`\`\`

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   \`\`\`bash
   git clone https://github.com/pratham3333333/portfolio.git
   cd portfolio
   \`\`\`

2. **Install dependencies**
   \`\`\`bash
   npm install
   \`\`\`

3. **Run the development server**
   \`\`\`bash
   npm run dev
   \`\`\`

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript type checking
- `npm run format` - Format code with Prettier
- `npm run test` - Run tests

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. **One-Click Deploy**
   [![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/pratham3333333/portfolio)

2. **Manual Deployment**
   \`\`\`bash
   # Install Vercel CLI
   npm i -g vercel
   
   # Deploy
   vercel --prod
   \`\`\`

3. **GitHub Integration**
   - Connect your GitHub repository to Vercel
   - Enable automatic deployments on push to main branch
   - Set up environment variables if needed

### Environment Variables

For production deployment, you may need to set up environment variables:

\`\`\`env
# Optional: Analytics
NEXT_PUBLIC_GA_ID=your_google_analytics_id

# Optional: Contact form (if using a service)
CONTACT_FORM_ENDPOINT=your_form_endpoint
\`\`\`

## 📝 Customization

### Update Personal Information

1. **Basic Info**: Edit `app/layout.tsx` for meta tags and SEO
2. **Content**: Update component files in `components/` folder:
   - `Hero.tsx` - Name, title, summary
   - `About.tsx` - Professional summary and timeline
   - `Skills.tsx` - Technical skills and proficiency
   - `Projects.tsx` - Portfolio projects
   - `Experience.tsx` - Work experience
   - `Certifications.tsx` - Certifications and education
   - `Contact.tsx` - Contact information

3. **Resume**: Replace `public/resume.pdf` with your resume
4. **Images**: Add your photos to `public/` folder
5. **Colors**: Modify `tailwind.config.js` for custom color scheme

### Adding New Sections

1. Create a new component in `components/`
2. Import and add to `app/page.tsx`
3. Update navigation in `components/Navbar.tsx`

## 🔧 Performance Optimization

- **Image Optimization**: Uses Next.js Image component with lazy loading
- **Code Splitting**: Automatic code splitting for optimal loading
- **Font Optimization**: Preloaded Google Fonts with display swap
- **Bundle Analysis**: Run `npm run build` to see bundle size analysis

## ♿ Accessibility Features

- Semantic HTML structure
- ARIA labels and roles
- Keyboard navigation support
- Color contrast compliance
- Screen reader friendly
- Focus management

## 📊 SEO Features

- Comprehensive meta tags
- OpenGraph and Twitter Card support
- JSON-LD structured data
- Sitemap generation
- Robots.txt configuration
- Performance optimized for Core Web Vitals

## 🧪 Testing

\`\`\`bash
# Run all tests
npm run test

# Run tests in watch mode
npm run test:watch

# Run type checking
npm run type-check
\`\`\`

## 📈 Analytics (Optional)

To add Google Analytics:

1. Get your GA4 measurement ID
2. Add to environment variables
3. Uncomment analytics code in `app/layout.tsx`

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📞 Contact

**Pratham Brijendra Dubey**
- Email: prathamdubey476@gmail.com
- Phone: +91 9892108662
- LinkedIn: [prathamdubey-cloud-devops-web](https://www.linkedin.com/in/prathamdubey-cloud-devops-web)
- GitHub: [pratham3333333](https://pratham3333333.github.io/Portfolio/)

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) for the amazing React framework
- [Tailwind CSS](https://tailwindcss.com/) for the utility-first CSS framework
- [shadcn/ui](https://ui.shadcn.com/) for the beautiful UI components
- [Lucide](https://lucide.dev/) for the icon library
- [Vercel](https://vercel.com/) for hosting and deployment

---

**Built with ❤️ by Pratham Brijendra Dubey**
