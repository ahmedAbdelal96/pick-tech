import { type NextRequest, NextResponse } from "next/server"
import connectDB from "@/lib/db"
import Review from "@/lib/models/Review"

export const revalidate = 0

/**
 * GET /api/reviews - Get approved reviews
 */
export async function GET(request: NextRequest) {
  try {
    await connectDB()
    const { searchParams } = new URL(request.url)
    const approved = searchParams.get("approved")

    const query: any = {}

    if (approved === "true") {
      query.approved = true
    } else if (approved === "false") {
      query.approved = false
    }
    // If approved param is not provided, maybe return all? Or just approved?
    // Usually public API returns approved only.
    // But let's follow the logic: if param is missing, return all (admin view might need it).
    // Actually, the previous code returned all if param was missing.

    const reviews = await Review.find(query).sort({ createdAt: -1 })

    return NextResponse.json({
      reviews,
      total: reviews.length,
    })
  } catch (error) {
    console.error("Error fetching reviews:", error)
    return NextResponse.json({ error: "Failed to fetch reviews" }, { status: 500 })
  }
}

/**
 * POST /api/reviews - Submit a new review
 */
export async function POST(request: NextRequest) {
  try {
    await connectDB()
    const data = await request.json()

    // Validate required fields
    if (!data.name || !data.email || !data.rating || (!data.text && !data.comment)) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    // Validate rating
    if (data.rating < 1 || data.rating > 5) {
      return NextResponse.json({ error: "Rating must be between 1 and 5" }, { status: 400 })
    }

    // Validate review length
    const content = data.text || data.comment
    if (content.length < 50) {
      return NextResponse.json({ error: "Review must be at least 50 characters" }, { status: 400 })
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(data.email)) {
      return NextResponse.json({ error: "Invalid email format" }, { status: 400 })
    }

    // Create new review
    const newReview = await Review.create({
      name: data.name,
      email: data.email,
      company: data.company || "Unknown",
      position: data.position || "Client",
      rating: data.rating,
      comment: content,
      approved: false, // Requires admin approval
      project: data.project,
      date: new Date().toISOString().split('T')[0], // Current date YYYY-MM-DD
    })

    return NextResponse.json(
      {
        success: true,
        message: "Thank you! Your review is pending approval.",
        review: newReview
      },
      { status: 201 },
    )
  } catch (error) {
    console.error("Error submitting review:", error)
    return NextResponse.json({ error: "Failed to submit review" }, { status: 500 })
  }
}
