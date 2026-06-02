import { type NextRequest, NextResponse } from "next/server"

// In-memory storage for demo (would be MongoDB in production)
const contactSubmissions: Array<{
  id: string
  name: string
  email: string
  phone: string
  company?: string
  service?: string
  budget?: string
  message: string
  status: "UNREAD" | "READ" | "REPLIED"
  createdAt: Date
}> = []

/**
 * POST /api/contact - Submit contact form
 */
export async function POST(request: NextRequest) {
  try {
    const data = await request.json()

    // Validate required fields
    if (!data.name || !data.email || !data.phone || !data.message) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(data.email)) {
      return NextResponse.json({ error: "Invalid email format" }, { status: 400 })
    }

    // Create new submission
    const submission = {
      id: Date.now().toString(),
      name: data.name,
      email: data.email,
      phone: data.phone,
      company: data.company || undefined,
      service: data.service || undefined,
      budget: data.budget || undefined,
      message: data.message,
      status: "UNREAD" as const,
      createdAt: new Date(),
    }

    contactSubmissions.push(submission)

    // Generate WhatsApp link
    const whatsappNumber = process.env.WHATSAPP_NUMBER || "1234567890"
    const whatsappMessage = encodeURIComponent(`Hi! I'm ${data.name} from ${data.company || "N/A"}.\n\n${data.message}`)
    const whatsappLink = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`

    return NextResponse.json(
      {
        success: true,
        whatsappLink,
        message: "Your message has been sent successfully!",
      },
      { status: 201 },
    )
  } catch (error) {
    console.error("Error submitting contact form:", error)
    return NextResponse.json({ error: "Failed to submit contact form" }, { status: 500 })
  }
}

/**
 * GET /api/contact - Get contact submissions (admin only)
 */
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const status = searchParams.get("status")

    let filteredSubmissions = contactSubmissions

    if (status && ["UNREAD", "READ", "REPLIED"].includes(status)) {
      filteredSubmissions = contactSubmissions.filter((s) => s.status === status)
    }

    // Sort by newest first
    filteredSubmissions.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())

    return NextResponse.json({
      submissions: filteredSubmissions,
      total: filteredSubmissions.length,
      unreadCount: contactSubmissions.filter((s) => s.status === "UNREAD").length,
    })
  } catch (error) {
    console.error("Error fetching submissions:", error)
    return NextResponse.json({ error: "Failed to fetch submissions" }, { status: 500 })
  }
}
