"use client"

import { useState, useEffect } from "react"
import { Star, Check, X, Clock, Search, MoreHorizontal, Mail, Loader2 } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { toast } from "sonner" 

interface Review {
  _id: string
  name: string
  email: string
  company: string
  rating: number
  comment: string
  approved: boolean
  createdAt: string
  project?: string
  position?: string
}

export default function ReviewsPage() {
  const [reviews, setReviews] = useState<Review[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState("")
  const [tab, setTab] = useState("pending")

  const fetchReviews = async () => {
    try {
      setIsLoading(true)
      const res = await fetch("/api/reviews")
      if (!res.ok) throw new Error("Failed to fetch reviews")
      const data = await res.json()
      setReviews(data.reviews || [])
    } catch (error) {
      console.error("Error loading reviews:", error)
      toast.error("Failed to load reviews")
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchReviews()
  }, [])

  const handleApprove = async (id: string) => {
    try {
      const res = await fetch(`/api/reviews/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ approved: true }),
      })

      if (!res.ok) throw new Error("Failed to approve review")

      setReviews(reviews.map((r) => (r._id === id ? { ...r, approved: true } : r)))
      toast.success("Review approved successfully")
    } catch (error) {
      console.error("Error approving review:", error)
      toast.error("Failed to approve review")
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this review?")) return

    try {
      const res = await fetch(`/api/reviews/${id}`, {
        method: "DELETE",
      })

      if (!res.ok) throw new Error("Failed to delete review")

      setReviews(reviews.filter((r) => r._id !== id))
      toast.success("Review deleted successfully")
    } catch (error) {
      console.error("Error deleting review:", error)
      toast.error("Failed to delete review")
    }
  }

  const pendingReviews = reviews.filter((r) => !r.approved)
  const approvedReviews = reviews.filter((r) => r.approved)

  const filteredReviews = (tab === "pending" ? pendingReviews : approvedReviews).filter(
    (review) =>
      review.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      review.company?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      review.comment?.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  if (isLoading) {
    return (
      <div className="flex h-[50vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Reviews</h1>
        <p className="text-muted-foreground">Moderate and manage client reviews</p>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-full bg-yellow-100 dark:bg-yellow-900/30 flex items-center justify-center">
                <Clock className="h-6 w-6 text-yellow-600" />
              </div>
              <div>
                <div className="text-2xl font-bold">{pendingReviews.length}</div>
                <div className="text-sm text-muted-foreground">Pending Reviews</div>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                <Check className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <div className="text-2xl font-bold">{approvedReviews.length}</div>
                <div className="text-sm text-muted-foreground">Approved Reviews</div>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                <Star className="h-6 w-6 text-primary" />
              </div>
              <div>
                <div className="text-2xl font-bold">
                  {reviews.length > 0
                    ? (reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length).toFixed(1)
                    : "0.0"}
                </div>
                <div className="text-sm text-muted-foreground">Average Rating</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabs & Search */}
      <Tabs value={tab} onValueChange={setTab}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <TabsList>
            <TabsTrigger value="pending" className="gap-2">
              Pending
              {pendingReviews.length > 0 && (
                <Badge variant="secondary" className="h-5 px-1.5">
                  {pendingReviews.length}
                </Badge>
              )}
            </TabsTrigger>
            <TabsTrigger value="approved">Approved</TabsTrigger>
          </TabsList>
          <div className="relative w-full sm:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search reviews..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        <TabsContent value="pending" className="space-y-4 mt-6">
          {filteredReviews.length === 0 ? (
            <Card>
              <CardContent className="py-12 text-center">
                <Clock className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                <h3 className="font-medium mb-1">No pending reviews</h3>
                <p className="text-sm text-muted-foreground">All reviews have been moderated</p>
              </CardContent>
            </Card>
          ) : (
            filteredReviews.map((review) => (
              <ReviewCard
                key={review._id}
                review={review}
                onApprove={() => handleApprove(review._id)}
                onDelete={() => handleDelete(review._id)}
              />
            ))
          )}
        </TabsContent>

        <TabsContent value="approved" className="space-y-4 mt-6">
          {filteredReviews.length === 0 ? (
            <Card>
              <CardContent className="py-12 text-center">
                <Star className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                <h3 className="font-medium mb-1">No approved reviews yet</h3>
                <p className="text-sm text-muted-foreground">Approved reviews will appear here</p>
              </CardContent>
            </Card>
          ) : (
            filteredReviews.map((review) => (
              <ReviewCard
                key={review._id}
                review={review}
                onDelete={() => handleDelete(review._id)}
              />
            ))
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}

function ReviewCard({
  review,
  onApprove,
  onDelete,
}: {
  review: Review
  onApprove?: () => void
  onDelete: () => void
}) {
  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex flex-col sm:flex-row sm:items-start gap-4">
          <Avatar className="h-12 w-12">
            <AvatarFallback>{review.name.charAt(0)}</AvatarFallback>
          </Avatar>

          <div className="flex-1 min-w-0">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
              <div>
                <div className="font-medium">{review.name}</div>
                <div className="text-sm text-muted-foreground">
                  {review.company && `${review.company} • `}
                  {new Date(review.createdAt).toLocaleDateString()}
                </div>
              </div>
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`h-4 w-4 ${i < review.rating ? "text-yellow-500 fill-yellow-500" : "text-muted"}`}
                  />
                ))}
              </div>
            </div>

            <p className="text-sm text-muted-foreground mb-4">{review.comment}</p>

            <div className="flex flex-wrap items-center gap-2">
              {!review.approved && onApprove ? (
                <>
                  <Button size="sm" onClick={onApprove}>
                    <Check className="mr-1 h-3 w-3" />
                    Approve
                  </Button>
                  <Button size="sm" variant="outline" onClick={onDelete}>
                    <X className="mr-1 h-3 w-3" />
                    Reject
                  </Button>
                </>
              ) : (
                <Badge
                  variant="secondary"
                  className="bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                >
                  <Check className="mr-1 h-3 w-3" />
                  Approved
                </Badge>
              )}

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button size="sm" variant="ghost">
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={() => window.location.href = `mailto:${review.email}`}>
                    <Mail className="mr-2 h-4 w-4" />
                    Email Reviewer
                  </DropdownMenuItem>
                  <DropdownMenuItem className="text-destructive" onClick={onDelete}>
                    <X className="mr-2 h-4 w-4" />
                    Delete Review
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

