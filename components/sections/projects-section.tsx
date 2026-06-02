import Link from "next/link"
import Image from "next/image"
import { ArrowRight, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"

const featuredProjects = [
  {
    id: 1,
    title: "E-Commerce Platform",
    slug: "e-commerce-platform",
    description:
      "A full-featured online store with payment integration, inventory management, and real-time analytics.",
    company: "ShopCo",
    tools: ["Next.js", "Stripe", "MongoDB", "Tailwind"],
    image: "/modern-ecommerce-dashboard.png",
    featured: true,
  },
  {
    id: 2,
    title: "Healthcare Mobile App",
    slug: "healthcare-mobile-app",
    description:
      "Telemedicine app connecting patients with doctors through video consultations and appointment scheduling.",
    company: "HealthTech Inc",
    tools: ["React Native", "Firebase", "WebRTC"],
    image: "/healthcare-mobile-app.png",
    featured: true,
  },
  {
    id: 3,
    title: "CRM Dashboard",
    slug: "crm-dashboard",
    description: "Comprehensive customer relationship management system with advanced reporting and automation.",
    company: "SalesPro",
    tools: ["React", "Node.js", "PostgreSQL"],
    image: "/crm-dashboard-analytics-interface.jpg",
    featured: true,
  },
]

export function ProjectsSection() {
  return (
    <section className="py-20 lg:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-12">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-2">Featured Projects</h2>
            <p className="text-lg text-muted-foreground">Showcasing our best work and innovative solutions</p>
          </div>
          <Button variant="outline" asChild>
            <Link href="/projects">
              View All Projects
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredProjects.map((project) => (
            <Card key={project.id} className="group overflow-hidden hover:shadow-xl transition-all duration-300">
              <div className="relative aspect-video overflow-hidden">
                <Image
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                  <Button size="sm" variant="secondary" asChild>
                    <Link href={`/projects/${project.slug}`}>
                      View Details
                      <ExternalLink className="ml-2 h-3 w-3" />
                    </Link>
                  </Button>
                </div>
              </div>
              <CardContent className="p-6">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs text-muted-foreground">{project.company}</span>
                </div>
                <h3 className="font-semibold text-lg mb-2 group-hover:text-primary transition-colors">
                  <Link href={`/projects/${project.slug}`}>{project.title}</Link>
                </h3>
                <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tools.slice(0, 3).map((tool) => (
                    <Badge key={tool} variant="secondary" className="text-xs">
                      {tool}
                    </Badge>
                  ))}
                  {project.tools.length > 3 && (
                    <Badge variant="secondary" className="text-xs">
                      +{project.tools.length - 3}
                    </Badge>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
