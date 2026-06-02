import { type NextRequest, NextResponse } from "next/server"
import connectDB from "@/lib/db"
import Project from "@/lib/models/Project"

export const revalidate = 0 // Disable static caching for dynamic DB content

/**
 * GET /api/projects - List projects
 */
export async function GET(request: NextRequest) {
  try {
    await connectDB()
    const { searchParams } = new URL(request.url)
    const page = Number.parseInt(searchParams.get("page") || "1")
    const limit = Number.parseInt(searchParams.get("limit") || "12")
    const search = searchParams.get("search") || ""
    const filter = searchParams.get("filter") || ""
    const sort = searchParams.get("sort") || "newest"
    const featured = searchParams.get("featured")

    // Build query
    const query: any = { status: "PUBLISHED" }

    // Featured filter
    if (featured === "true") {
      query.featured = true
    }

    // Search filter
    if (search) {
      const searchRegex = new RegExp(search, "i")
      query.$or = [
        { title: searchRegex },
        { description: searchRegex },
        { company: searchRegex },
      ]
    }

    // Category/year filter
    if (filter) {
      if (!isNaN(Number(filter))) {
        query.year = Number.parseInt(filter)
      } else {
        // Filter by tool or category if added to model
        query.tools = { $in: [new RegExp(filter, "i")] }
      }
    }

    // Sort
    let sortOption: any = { createdAt: -1 }
    switch (sort) {
      case "newest":
        sortOption = { createdAt: -1 }
        break
      case "featured":
        // Sort by featured first, then newest
        sortOption = { featured: -1, createdAt: -1 }
        break
      case "a-z":
        sortOption = { title: 1 }
        break
      case "popular":
        sortOption = { views: -1 }
        break
    }

    // Pagination
    const skip = (page - 1) * limit

    const [projects, total] = await Promise.all([
      Project.find(query).sort(sortOption).skip(skip).limit(limit),
      Project.countDocuments(query),
    ])

    const totalPages = Math.ceil(total / limit)

    return NextResponse.json(
      {
        projects,
        pagination: {
          page,
          limit,
          total,
          totalPages,
        },
      },
      {
        headers: {
          "Cache-Control": "no-store",
        },
      },
    )
  } catch (error) {
    console.error("Error fetching projects:", error)
    return NextResponse.json({ error: "Failed to fetch projects" }, { status: 500 })
  }
}

/**
 * POST /api/projects - Create a new project
 */
export async function POST(request: NextRequest) {
  try {
    await connectDB()
    const body = await request.json()
    
    // Basic validation could be added here or handled by Mongoose
    
    // Generate slug if not provided
    if (!body.slug && body.title) {
      body.slug = body.title
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)+/g, "")
    }

    const project = await Project.create(body)
    
    return NextResponse.json(project, { status: 201 })
  } catch (error) {
    console.error("Error creating project:", error)
    return NextResponse.json({ error: "Failed to create project" }, { status: 500 })
  }
}
