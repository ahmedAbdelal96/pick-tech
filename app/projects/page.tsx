import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"
import Image from "next/image"
import { ExternalLink } from "lucide-react"
import { ProjectFilters } from "@/components/projects/project-filters"
import connectDB from "@/lib/db"
import Project from "@/lib/models/Project"

export const revalidate = 0

export default async function ProjectsPage({ 
  searchParams 
}: { 
  searchParams: Promise<{ [key: string]: string | string[] | undefined }> 
}) {
  await connectDB()
  const params = await searchParams
  const search = typeof params.search === 'string' ? params.search : ""
  const filter = typeof params.filter === 'string' ? params.filter : ""
  
  const query: any = { status: "PUBLISHED" }
  
  if (search) {
     const searchRegex = new RegExp(search, "i")
     query.$or = [
        { title: searchRegex },
        { description: searchRegex },
        { company: searchRegex },
      ]
  }
  
  if (filter && filter !== "All") {
     query.category = filter
  }

  const projects = await Project.find(query).sort({ createdAt: -1 })

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-16">
        {/* Hero Section */}
        <section className="py-20 lg:py-32 bg-gradient-to-b from-primary/5 to-background">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center">
              <Badge className="mb-4">Our Work</Badge>
              <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-6 text-balance">
                Projects That Drive Results
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Explore our portfolio of successful projects across web, mobile, and desktop platforms.
              </p>
            </div>
          </div>
        </section>

        {/* Filters */}
        <section className="py-8 border-b border-border sticky top-16 bg-background/95 backdrop-blur z-40">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <ProjectFilters />
          </div>
        </section>

        {/* Projects Grid */}
        <section className="py-16 lg:py-24">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            {projects.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-muted-foreground text-lg">No projects found matching your criteria.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {projects.map((project) => (
                  <Card key={project._id.toString()} className="group overflow-hidden hover:shadow-xl transition-all duration-300">
                    <div className="relative aspect-video overflow-hidden">
                      <Image
                        src={project.image || (project.images && project.images[0]?.url) || "/placeholder.svg"}
                        alt={project.title}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      {project.featured && <Badge className="absolute top-3 left-3">Featured</Badge>}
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
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs text-muted-foreground">{project.company}</span>
                        <Badge variant="outline" className="text-xs">
                          {project.year}
                        </Badge>
                      </div>
                      <h3 className="font-semibold text-lg mb-2 group-hover:text-primary transition-colors">
                        <Link href={`/projects/${project.slug}`}>{project.title}</Link>
                      </h3>
                      <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{project.description}</p>
                      <div className="flex flex-wrap gap-2">
                        {project.tools.slice(0, 3).map((tool: string) => (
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
            )}

            {/* Load More - Removed as we have pagination in API but here we show all for now or could implement pagination */}
            {/* <div className="text-center mt-12">
              <Button variant="outline" size="lg">
                Load More Projects
              </Button>
            </div> */}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
