import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import Link from "next/link"
import Image from "next/image"
import { ArrowLeft, ExternalLink, Calendar, Building, Users, Clock } from "lucide-react"
import { CTASection } from "@/components/sections/cta-section"
import { notFound } from "next/navigation"

// This would come from database in production
const projectsData: Record<
  string,
  {
    title: string
    description: string
    fullDescription: string
    company: string
    tools: string[]
    year: number
    duration: string
    teamSize: number
    projectUrl?: string
    images: string[]
    challenge: string
    solution: string
    results: string[]
  }
> = {
  "e-commerce-platform": {
    title: "E-Commerce Platform",
    description:
      "A full-featured online store with payment integration, inventory management, and real-time analytics.",
    fullDescription:
      "We developed a comprehensive e-commerce platform for ShopCo that handles thousands of transactions daily. The platform features a modern, responsive design, seamless payment processing through Stripe, and a powerful admin dashboard for inventory and order management.",
    company: "ShopCo",
    tools: ["Next.js", "Stripe", "MongoDB", "Tailwind CSS", "Redis", "AWS"],
    year: 2024,
    duration: "4 months",
    teamSize: 5,
    projectUrl: "https://shopco.example.com",
    images: [
      "/ecommerce-homepage-hero-section.jpg",
      "/ecommerce-product-listing.png",
      "/ecommerce-checkout.png",
      "/ecommerce-admin-dashboard-analytics.jpg",
    ],
    challenge:
      "ShopCo needed to replace their outdated e-commerce system that was struggling to handle increasing traffic and lacked modern features. They required a scalable solution that could grow with their business while providing an exceptional user experience.",
    solution:
      "We built a modern, headless e-commerce platform using Next.js for the frontend and a custom API backend. The architecture uses MongoDB for flexible product data storage and Redis for caching to ensure fast page loads. Stripe integration provides secure payment processing with support for multiple payment methods.",
    results: [
      "300% increase in page load speed",
      "45% improvement in conversion rate",
      "99.9% uptime since launch",
      "50% reduction in cart abandonment",
    ],
  },
  "healthcare-mobile-app": {
    title: "Healthcare Mobile App",
    description: "Telemedicine app connecting patients with doctors through video consultations.",
    fullDescription:
      "A comprehensive telemedicine solution that enables patients to consult with healthcare providers remotely. Features include video consultations, appointment scheduling, prescription management, and secure health record access.",
    company: "HealthTech Inc",
    tools: ["React Native", "Firebase", "WebRTC", "Node.js", "PostgreSQL"],
    year: 2023,
    duration: "6 months",
    teamSize: 7,
    images: [
      "/healthcare-app-login-screen-mobile.jpg",
      "/healthcare-app-doctor-list-screen.jpg",
      "/healthcare-app-video-call-interface.jpg",
      "/healthcare-app-appointment-booking.jpg",
    ],
    challenge:
      "HealthTech Inc wanted to expand their services to reach patients in remote areas who have limited access to healthcare facilities. They needed a HIPAA-compliant solution that could handle video consultations and sensitive medical data.",
    solution:
      "We developed a cross-platform mobile app using React Native that provides seamless video consultations via WebRTC. The backend is built on Node.js with PostgreSQL for secure data storage. All communications are encrypted end-to-end, and the system is fully HIPAA compliant.",
    results: [
      "10,000+ registered patients in first month",
      "Average wait time reduced to under 5 minutes",
      "4.8 star rating on app stores",
      "95% patient satisfaction rate",
    ],
  },
  "crm-dashboard": {
    title: "CRM Dashboard",
    description: "Comprehensive customer relationship management system with advanced reporting.",
    fullDescription:
      "A powerful CRM solution designed to help sales teams manage their customer relationships more effectively. Features include lead tracking, pipeline management, automated workflows, and comprehensive analytics.",
    company: "SalesPro",
    tools: ["React", "Node.js", "PostgreSQL", "Chart.js", "Redis", "Docker"],
    year: 2023,
    duration: "5 months",
    teamSize: 4,
    images: [
      "/crm-dashboard-overview-analytics.jpg",
      "/crm-sales-pipeline-kanban-board.jpg",
      "/crm-customer-profile-page.jpg",
      "/crm-reports-and-charts.jpg",
    ],
    challenge:
      "SalesPro was using spreadsheets and disconnected tools to manage their growing customer base. They needed a unified system that could scale with their team and provide actionable insights from their sales data.",
    solution:
      "We created a custom CRM tailored to SalesPro's specific workflow. The React-based frontend provides a responsive, intuitive interface while the Node.js backend handles complex data operations. Real-time updates keep the entire team in sync.",
    results: [
      "40% increase in sales team productivity",
      "60% faster lead response time",
      "Unified view of all customer interactions",
      "Automated reporting saves 10+ hours per week",
    ],
  },
}

export default async function ProjectDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const project = projectsData[slug]

  if (!project) {
    notFound()
  }

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-16">
        {/* Hero Section */}
        <section className="py-12 lg:py-20 bg-gradient-to-b from-primary/5 to-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <Button variant="ghost" asChild className="mb-6">
              <Link href="/projects">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Projects
              </Link>
            </Button>

            <div className="max-w-4xl">
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tools.slice(0, 4).map((tool) => (
                  <Badge key={tool} variant="secondary">
                    {tool}
                  </Badge>
                ))}
              </div>
              <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">{project.title}</h1>
              <p className="text-lg text-muted-foreground mb-6">{project.fullDescription}</p>

              <div className="flex flex-wrap gap-6 text-sm">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Building className="h-4 w-4" />
                  <span>{project.company}</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Calendar className="h-4 w-4" />
                  <span>{project.year}</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Clock className="h-4 w-4" />
                  <span>{project.duration}</span>
                </div>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Users className="h-4 w-4" />
                  <span>{project.teamSize} team members</span>
                </div>
              </div>

              {project.projectUrl && (
                <Button className="mt-6" asChild>
                  <a href={project.projectUrl} target="_blank" rel="noopener noreferrer">
                    Visit Website
                    <ExternalLink className="ml-2 h-4 w-4" />
                  </a>
                </Button>
              )}
            </div>
          </div>
        </section>

        {/* Images Gallery */}
        <section className="py-12 lg:py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {project.images.map((image, index) => (
                <div key={index} className="relative aspect-video rounded-xl overflow-hidden bg-muted">
                  <Image
                    src={image || "/placeholder.svg"}
                    alt={`${project.title} screenshot ${index + 1}`}
                    fill
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Challenge & Solution */}
        <section className="py-12 lg:py-20 bg-muted/30">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-8">
              <Card>
                <CardHeader>
                  <CardTitle>The Challenge</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">{project.challenge}</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>Our Solution</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">{project.solution}</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Results */}
        <section className="py-12 lg:py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center mb-12">
              <h2 className="text-3xl font-bold mb-4">Results & Impact</h2>
              <p className="text-muted-foreground">The measurable outcomes of our collaboration</p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-4xl mx-auto">
              {project.results.map((result, index) => (
                <Card key={index} className="text-center">
                  <CardContent className="pt-6">
                    <p className="font-medium">{result}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Technologies */}
        <section className="py-12 lg:py-20 bg-muted/30">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-3xl font-bold mb-4">Technologies Used</h2>
              <p className="text-muted-foreground mb-8">The tech stack that powered this project</p>
              <div className="flex flex-wrap justify-center gap-3">
                {project.tools.map((tool) => (
                  <Badge key={tool} variant="secondary" className="text-base py-2 px-4">
                    {tool}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </section>

        <CTASection />
      </main>
      <Footer />
    </div>
  )
}
