import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Target, Eye, Users, Heart, Lightbulb } from "lucide-react"
import Image from "next/image"

const values = [
  {
    icon: Target,
    title: "Excellence",
    description: "We strive for excellence in every line of code and every project we deliver.",
  },
  {
    icon: Heart,
    title: "Passion",
    description: "We are passionate about technology and its power to transform businesses.",
  },
  {
    icon: Users,
    title: "Collaboration",
    description: "We work closely with our clients to understand their needs and exceed expectations.",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description: "We embrace new technologies and approaches to deliver cutting-edge solutions.",
  },
]

const team = [
  {
    name: "Ahmed Hassan",
    role: "CEO & Founder",
    image: "/ceo-portrait.png",
    bio: "10+ years of software development experience",
  },
  {
    name: "Sara Ahmed",
    role: "CTO",
    image: "/professional-woman-cto.png",
    bio: "Expert in cloud architecture and scalable systems",
  },
  {
    name: "Mohamed Ali",
    role: "Lead Developer",
    image: "/professional-developer-portrait.png",
    bio: "Full-stack developer specializing in React and Node.js",
  },
  {
    name: "Fatima Ibrahim",
    role: "UX/UI Designer",
    image: "/professional-woman-designer.png",
    bio: "Creating beautiful and intuitive user experiences",
  },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-16">
        {/* Hero Section */}
        <section className="py-20 lg:py-32 bg-gradient-to-b from-primary/5 to-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center">
              <Badge className="mb-4">About Us</Badge>
              <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-6 text-balance">
                Building Digital Excellence Since 2014
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Pick Tech is a leading software development company dedicated to transforming ideas into powerful
                digital solutions. We combine technical expertise with creative innovation to deliver exceptional
                results.
              </p>
            </div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="py-20 lg:py-32">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-8">
              <Card className="bg-primary text-primary-foreground">
                <CardContent className="p-8">
                  <Target className="h-12 w-12 mb-6 opacity-80" />
                  <h2 className="text-2xl font-bold mb-4">Our Mission</h2>
                  <p className="text-primary-foreground/80 leading-relaxed">
                    To empower businesses with innovative software solutions that drive growth, efficiency, and
                    competitive advantage in the digital age. We are committed to delivering excellence through
                    cutting-edge technology and unparalleled service.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-8">
                  <Eye className="h-12 w-12 mb-6 text-primary" />
                  <h2 className="text-2xl font-bold mb-4">Our Vision</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    To be the most trusted technology partner for businesses worldwide, recognized for our innovation,
                    quality, and commitment to client success. We envision a world where technology seamlessly empowers
                    every business.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-20 lg:py-32 bg-muted/30">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mx-auto text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">Our Core Values</h2>
              <p className="text-lg text-muted-foreground">The principles that guide everything we do</p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((value) => (
                <Card key={value.title} className="text-center">
                  <CardContent className="p-6">
                    <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                      <value.icon className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="font-semibold text-lg mb-2">{value.title}</h3>
                    <p className="text-sm text-muted-foreground">{value.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="py-20 lg:py-32">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mx-auto text-center mb-16">
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">Meet Our Team</h2>
              <p className="text-lg text-muted-foreground">The talented people behind our success</p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {team.map((member) => (
                <Card key={member.name} className="overflow-hidden group">
                  <div className="relative aspect-square overflow-hidden">
                    <Image
                      src={member.image || "/placeholder.svg"}
                      alt={member.name}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <CardContent className="p-6 text-center">
                    <h3 className="font-semibold text-lg">{member.name}</h3>
                    <p className="text-sm text-primary mb-2">{member.role}</p>
                    <p className="text-sm text-muted-foreground">{member.bio}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="py-20 lg:py-32 bg-primary">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              {[
                { value: "10+", label: "Years Experience" },
                { value: "150+", label: "Projects Completed" },
                { value: "50+", label: "Happy Clients" },
                { value: "20+", label: "Team Members" },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="text-4xl sm:text-5xl font-bold text-primary-foreground mb-2">{stat.value}</div>
                  <div className="text-primary-foreground/70">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
