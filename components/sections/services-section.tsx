import { Globe, Smartphone, Monitor, Users, Zap, Shield } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const services = [
  {
    icon: Globe,
    title: "Web Development",
    description:
      "Custom web applications built with modern technologies like React, Next.js, and Node.js for optimal performance and scalability.",
  },
  {
    icon: Smartphone,
    title: "Mobile Applications",
    description: "Native and cross-platform mobile apps for iOS and Android using React Native and Flutter.",
  },
  {
    icon: Monitor,
    title: "Desktop Software",
    description: "Powerful desktop applications using Electron and native frameworks for Windows, macOS, and Linux.",
  },
  {
    icon: Users,
    title: "IT Consulting",
    description: "Expert guidance on technology strategy, architecture design, and digital transformation initiatives.",
  },
  {
    icon: Zap,
    title: "API Development",
    description: "Robust and scalable REST and GraphQL APIs that power your applications and integrations.",
  },
  {
    icon: Shield,
    title: "Security Solutions",
    description: "Comprehensive security audits, penetration testing, and secure development practices.",
  },
]

export function ServicesSection() {
  return (
    <section className="py-20 lg:py-32 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-2xl mx-auto text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">Our Services</h2>
          <p className="text-lg text-muted-foreground">
            Comprehensive software solutions tailored to your business needs
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => (
            <Card
              key={service.title}
              className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1 bg-card"
            >
              <CardHeader>
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <service.icon className="h-6 w-6 text-primary" />
                </div>
                <CardTitle className="text-xl">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base leading-relaxed">{service.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
