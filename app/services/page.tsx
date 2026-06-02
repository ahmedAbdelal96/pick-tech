import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { CTASection } from "@/components/sections/cta-section"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import {
  Globe,
  Smartphone,
  Monitor,
  Users,
  Zap,
  Shield,
  ArrowRight,
  CheckCircle2,
  Code2,
  Cloud,
  Palette,
} from "lucide-react"

const services = [
  {
    id: "web",
    icon: Globe,
    title: "Web Development",
    description: "Custom web applications built with modern technologies for optimal performance and scalability.",
    features: [
      "Responsive & Mobile-First Design",
      "Progressive Web Apps (PWA)",
      "E-commerce Solutions",
      "Content Management Systems",
      "Custom Web Applications",
      "API Development & Integration",
    ],
    technologies: ["React", "Next.js", "Vue.js", "Node.js", "TypeScript", "Tailwind CSS"],
  },
  {
    id: "mobile",
    icon: Smartphone,
    title: "Mobile Applications",
    description: "Native and cross-platform mobile apps for iOS and Android that delight users.",
    features: [
      "Native iOS Development",
      "Native Android Development",
      "Cross-Platform Solutions",
      "App Store Optimization",
      "Push Notifications",
      "Offline-First Architecture",
    ],
    technologies: ["React Native", "Flutter", "Swift", "Kotlin", "Firebase"],
  },
  {
    id: "desktop",
    icon: Monitor,
    title: "Desktop Software",
    description: "Powerful desktop applications for Windows, macOS, and Linux platforms.",
    features: [
      "Cross-Platform Applications",
      "System Integration",
      "Data Management Tools",
      "Automation Software",
      "Legacy System Modernization",
      "Custom Business Tools",
    ],
    technologies: ["Electron", ".NET", "C++", "Python", "Qt"],
  },
  {
    id: "consulting",
    icon: Users,
    title: "IT Consulting",
    description: "Expert guidance on technology strategy and digital transformation.",
    features: [
      "Technology Assessment",
      "Architecture Design",
      "Digital Strategy",
      "Process Optimization",
      "Team Augmentation",
      "Training & Workshops",
    ],
    technologies: ["Agile", "DevOps", "Cloud Migration", "Microservices"],
  },
  {
    id: "api",
    icon: Zap,
    title: "API Development",
    description: "Robust and scalable APIs that power your applications and integrations.",
    features: [
      "RESTful API Design",
      "GraphQL Development",
      "Third-Party Integrations",
      "API Documentation",
      "Rate Limiting & Security",
      "Webhook Implementation",
    ],
    technologies: ["REST", "GraphQL", "gRPC", "OpenAPI", "WebSockets"],
  },
  {
    id: "security",
    icon: Shield,
    title: "Security Solutions",
    description: "Comprehensive security services to protect your digital assets.",
    features: [
      "Security Audits",
      "Penetration Testing",
      "Secure Code Review",
      "Compliance Consulting",
      "Incident Response",
      "Security Training",
    ],
    technologies: ["OWASP", "SOC 2", "GDPR", "ISO 27001"],
  },
]

const processSteps = [
  {
    icon: Users,
    title: "Discovery",
    description: "We start by understanding your business goals, requirements, and challenges.",
  },
  {
    icon: Palette,
    title: "Design",
    description: "Our team creates detailed designs and prototypes for your approval.",
  },
  {
    icon: Code2,
    title: "Development",
    description: "We build your solution using agile methodologies and best practices.",
  },
  {
    icon: CheckCircle2,
    title: "Testing",
    description: "Rigorous testing ensures quality, performance, and security.",
  },
  {
    icon: Cloud,
    title: "Deployment",
    description: "We deploy your solution and provide ongoing support.",
  },
]

export default function ServicesPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-16">
        {/* Hero Section */}
        <section className="py-20 lg:py-32 bg-gradient-to-b from-primary/5 to-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center">
              <Badge className="mb-4">Our Services</Badge>
              <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-6 text-balance">
                Comprehensive Software Solutions
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                From web and mobile development to enterprise solutions, we offer a full spectrum of software services
                tailored to your business needs.
              </p>
            </div>
          </div>
        </section>

        {/* Services */}
        <section className="py-20 lg:py-32">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="space-y-24">
              {services.map((service, index) => (
                <div
                  key={service.id}
                  id={service.id}
                  className={`grid lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? "lg:flex-row-reverse" : ""}`}
                >
                  <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                    <div className="h-16 w-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
                      <service.icon className="h-8 w-8 text-primary" />
                    </div>
                    <h2 className="text-3xl font-bold mb-4">{service.title}</h2>
                    <p className="text-lg text-muted-foreground mb-6">{service.description}</p>

                    <div className="space-y-3 mb-8">
                      {service.features.map((feature) => (
                        <div key={feature} className="flex items-center gap-3">
                          <CheckCircle2 className="h-5 w-5 text-primary shrink-0" />
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>

                    <Button asChild>
                      <Link href="/contact">
                        Get Started
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </div>

                  <Card className={`${index % 2 === 1 ? "lg:order-1" : ""}`}>
                    <CardHeader>
                      <CardTitle>Technologies We Use</CardTitle>
                      <CardDescription>Our expertise spans across modern technologies</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="flex flex-wrap gap-2">
                        {service.technologies.map((tech) => (
                          <Badge key={tech} variant="secondary" className="text-sm py-1 px-3">
                            {tech}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Process */}
        <section className="py-20 lg:py-32 bg-muted/30">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mx-auto text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">Our Development Process</h2>
              <p className="text-lg text-muted-foreground">
                A proven methodology that ensures successful project delivery
              </p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
              {processSteps.map((step, index) => (
                <div key={step.title} className="relative">
                  <Card className="text-center h-full">
                    <CardContent className="pt-6">
                      <div className="h-12 w-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center mx-auto mb-4 font-bold">
                        {index + 1}
                      </div>
                      <h3 className="font-semibold text-lg mb-2">{step.title}</h3>
                      <p className="text-sm text-muted-foreground">{step.description}</p>
                    </CardContent>
                  </Card>
                  {index < processSteps.length - 1 && (
                    <div className="hidden lg:block absolute top-1/2 -right-3 transform -translate-y-1/2 text-muted-foreground">
                      <ArrowRight className="h-6 w-6" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        <CTASection />
      </main>
      <Footer />
    </div>
  )
}
