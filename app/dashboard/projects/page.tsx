import Link from "next/link"
import Image from "next/image"
import { Plus } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import connectDB from "@/lib/db"
import Project from "@/lib/models/Project"
import { DashboardProjectFilters } from "@/components/dashboard/project-filters"
import { ProjectActions } from "@/components/dashboard/project-actions"

export const revalidate = 0

export default async function ProjectsPage({ searchParams }: { searchParams: Promise<{ [key: string]: string | string[] | undefined }> }) {
  await connectDB()
  const params = await searchParams
  const search = typeof params.search === 'string' ? params.search : ""
  const status = typeof params.status === 'string' ? params.status : "all"

  const query: any = {}
  if (search) {
     const searchRegex = new RegExp(search, "i")
     query.$or = [
        { title: searchRegex },
        { company: searchRegex },
     ]
  }
  if (status && status !== "all") {
    query.status = status
  }

  const projects = await Project.find(query).sort({ createdAt: -1 }).lean()

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Projects</h1>
          <p className="text-muted-foreground">Manage your portfolio projects</p>
        </div>
        <Button asChild>
          <Link href="/dashboard/projects/create">
            <Plus className="mr-2 h-4 w-4" />
            Add Project
          </Link>
        </Button>
      </div>

      {/* Filters */}
      <DashboardProjectFilters />

      {/* Projects Table */}
      <Card>
        <CardHeader>
          <CardTitle>All Projects ({projects.length})</CardTitle>
          <CardDescription>Click on a project to edit its details</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Project</TableHead>
                <TableHead>Company</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Views</TableHead>
                <TableHead>Year</TableHead>
                <TableHead className="w-12"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {projects.map((project: any) => (
                <TableRow key={project._id.toString()}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <div className="relative h-10 w-16 rounded overflow-hidden bg-muted">
                        <Image
                          src={project.image || (project.images && project.images[0]?.url) || "/placeholder.svg"}
                          alt={project.title}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div>
                        <div className="font-medium flex items-center gap-2">
                          {project.title}
                          {project.featured && (
                            <Badge variant="secondary" className="text-xs">
                              Featured
                            </Badge>
                          )}
                        </div>
                        <div className="text-xs text-muted-foreground">{project.slug}</div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>{project.company}</TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        project.status === "PUBLISHED"
                          ? "default"
                          : project.status === "DRAFT"
                            ? "secondary"
                            : "outline"
                      }
                    >
                      {project.status.toLowerCase()}
                    </Badge>
                  </TableCell>
                  <TableCell>{project.views.toLocaleString()}</TableCell>
                  <TableCell>{project.year}</TableCell>
                  <TableCell>
                    <ProjectActions project={JSON.parse(JSON.stringify(project))} />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
