import { NextResponse } from "next/server"

export const revalidate = 3600 // 1 hour

/**
 * GET /api/stats - Public stats for homepage
 */
export async function GET() {
  try {
    // These would come from MongoDB aggregations in production
    const stats = {
      totalProjects: 150,
      totalClients: 50,
      yearsExperience: 10,
      clientSatisfaction: 99,
      totalReviews: 85,
      avgRating: 4.9,
    }

    return NextResponse.json(stats, {
      headers: {
        "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=7200",
      },
    })
  } catch (error) {
    console.error("Error fetching stats:", error)
    return NextResponse.json({ error: "Failed to fetch stats" }, { status: 500 })
  }
}
