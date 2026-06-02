import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { FolderKanban, Star, MessageSquare, Eye, TrendingUp, ArrowUpRight, Clock } from "lucide-react"

const stats = [
  { label: "Total Projects", value: "24", change: "+3 this month", icon: FolderKanban, trend: "up" },
  { label: "Pending Reviews", value: "5", change: "2 new today", icon: Star, trend: "neutral" },
  { label: "Unread Messages", value: "12", change: "+8 this week", icon: MessageSquare, trend: "up" },
  { label: "Monthly Views", value: "4,521", change: "+22% vs last month", icon: Eye, trend: "up" },
]

const recentActivity = [
  { type: "contact", message: "New contact from John Doe", time: "2 minutes ago" },
  { type: "review", message: "New review submitted by Sarah M.", time: "1 hour ago" },
  { type: "project", message: 'Project "Real Estate App" updated', time: "3 hours ago" },
  { type: "contact", message: "Message from Tech Corp replied", time: "5 hours ago" },
  { type: "review", message: "Review from Michael C. approved", time: "Yesterday" },
]

const topProjects = [
  { name: "E-Commerce Platform", views: 1250, status: "published" },
  { name: "Healthcare Mobile App", views: 890, status: "published" },
  { name: "CRM Dashboard", views: 720, status: "published" },
  { name: "Real Estate Platform", views: 320, status: "draft" },
]

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">Welcome back! Here&apos;s an overview of your website.</p>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <Card key={stat.label}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">{stat.label}</CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground flex items-center gap-1">
                {stat.trend === "up" && <TrendingUp className="h-3 w-3 text-green-500" />}
                {stat.change}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        {/* Recent Activity */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>Latest updates from your website</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivity.map((activity, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div
                    className={`h-2 w-2 mt-2 rounded-full ${
                      activity.type === "contact"
                        ? "bg-blue-500"
                        : activity.type === "review"
                          ? "bg-yellow-500"
                          : "bg-green-500"
                    }`}
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm">{activity.message}</p>
                    <p className="text-xs text-muted-foreground flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {activity.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Top Projects */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Top Projects</CardTitle>
              <CardDescription>Most viewed projects this month</CardDescription>
            </div>
            <Button variant="outline" size="sm" asChild>
              <Link href="/dashboard/projects">
                View All
                <ArrowUpRight className="ml-1 h-3 w-3" />
              </Link>
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {topProjects.map((project, index) => (
                <div key={project.name} className="flex items-center gap-4">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-muted font-medium text-sm">
                    {index + 1}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate">{project.name}</p>
                    <p className="text-xs text-muted-foreground">{project.views.toLocaleString()} views</p>
                  </div>
                  <Badge variant={project.status === "published" ? "default" : "secondary"}>{project.status}</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
          <CardDescription>Common tasks you might want to perform</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-3">
            <Button asChild>
              <Link href="/dashboard/projects/create">
                <FolderKanban className="mr-2 h-4 w-4" />
                Add New Project
              </Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/dashboard/reviews">
                <Star className="mr-2 h-4 w-4" />
                Moderate Reviews
              </Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/dashboard/contacts">
                <MessageSquare className="mr-2 h-4 w-4" />
                View Messages
              </Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/" target="_blank">
                <Eye className="mr-2 h-4 w-4" />
                View Website
              </Link>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
