"use client"

import { useState } from "react"
import { Mail, Phone, Clock, Search, MoreHorizontal, Check, Reply, Trash2, Building, DollarSign } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

const submissions = [
  {
    id: "1",
    name: "David Wilson",
    email: "david@enterprise.com",
    phone: "+1 (555) 123-4567",
    company: "Enterprise Corp",
    service: "Web Development",
    budget: "$50,000 - $100,000",
    message:
      "We need a complete overhaul of our enterprise portal. Looking for a team that can handle complex integrations with our existing systems.",
    status: "UNREAD",
    createdAt: "2024-03-28T10:30:00",
  },
  {
    id: "2",
    name: "Lisa Chen",
    email: "lisa@startup.io",
    phone: "+1 (555) 987-6543",
    company: "StartupIO",
    service: "Mobile Applications",
    budget: "$25,000 - $50,000",
    message:
      "Interested in developing a cross-platform mobile app for our fitness platform. Need push notifications and social features.",
    status: "UNREAD",
    createdAt: "2024-03-28T08:15:00",
  },
  {
    id: "3",
    name: "Mark Thompson",
    email: "mark@techsolutions.com",
    phone: "+1 (555) 456-7890",
    company: "Tech Solutions",
    service: "IT Consulting",
    budget: "$10,000 - $25,000",
    message: "Looking for consultation on our cloud migration strategy. We have about 50 microservices to migrate.",
    status: "READ",
    createdAt: "2024-03-27T14:20:00",
  },
  {
    id: "4",
    name: "Sarah Miller",
    email: "sarah@ecommerce.shop",
    phone: "+1 (555) 321-9876",
    company: "E-Commerce Shop",
    service: "Web Development",
    budget: "$25,000 - $50,000",
    message: "Need an e-commerce platform similar to what you built for ShopCo. Very impressed with the portfolio.",
    status: "REPLIED",
    createdAt: "2024-03-25T09:45:00",
  },
]

export default function ContactsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [tab, setTab] = useState("all")

  const unreadCount = submissions.filter((s) => s.status === "UNREAD").length

  const filteredSubmissions = submissions.filter((submission) => {
    const matchesSearch =
      submission.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      submission.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      submission.company?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      submission.message.toLowerCase().includes(searchQuery.toLowerCase())

    if (tab === "all") return matchesSearch
    return matchesSearch && submission.status === tab
  })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Contact Submissions</h1>
        <p className="text-muted-foreground">Manage messages from your contact form</p>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                <Mail className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <div className="text-2xl font-bold">{submissions.length}</div>
                <div className="text-sm text-muted-foreground">Total Messages</div>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-full bg-yellow-100 dark:bg-yellow-900/30 flex items-center justify-center">
                <Clock className="h-6 w-6 text-yellow-600" />
              </div>
              <div>
                <div className="text-2xl font-bold">{unreadCount}</div>
                <div className="text-sm text-muted-foreground">Unread</div>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                <Reply className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <div className="text-2xl font-bold">{submissions.filter((s) => s.status === "REPLIED").length}</div>
                <div className="text-sm text-muted-foreground">Replied</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabs & Search */}
      <Tabs value={tab} onValueChange={setTab}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <TabsList>
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="UNREAD" className="gap-2">
              Unread
              {unreadCount > 0 && (
                <Badge variant="secondary" className="h-5 px-1.5">
                  {unreadCount}
                </Badge>
              )}
            </TabsTrigger>
            <TabsTrigger value="READ">Read</TabsTrigger>
            <TabsTrigger value="REPLIED">Replied</TabsTrigger>
          </TabsList>
          <div className="relative w-full sm:w-80">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search messages..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        <TabsContent value={tab} className="space-y-4 mt-6">
          {filteredSubmissions.length === 0 ? (
            <Card>
              <CardContent className="py-12 text-center">
                <Mail className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                <h3 className="font-medium mb-1">No messages found</h3>
                <p className="text-sm text-muted-foreground">Try adjusting your search or filters</p>
              </CardContent>
            </Card>
          ) : (
            filteredSubmissions.map((submission) => <ContactCard key={submission.id} submission={submission} />)
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}

function ContactCard({
  submission,
}: {
  submission: {
    id: string
    name: string
    email: string
    phone: string
    company?: string
    service?: string
    budget?: string
    message: string
    status: string
    createdAt: string
  }
}) {
  const statusColors = {
    UNREAD: "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400",
    READ: "bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400",
    REPLIED: "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400",
  }

  return (
    <Card className={submission.status === "UNREAD" ? "border-primary/50 bg-primary/5" : ""}>
      <CardContent className="p-6">
        <div className="flex flex-col lg:flex-row lg:items-start gap-4">
          <div className="flex-1 min-w-0">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-3">
                <div>
                  <div className="font-semibold">{submission.name}</div>
                  <div className="text-sm text-muted-foreground flex flex-wrap items-center gap-x-3 gap-y-1">
                    <span className="flex items-center gap-1">
                      <Mail className="h-3 w-3" />
                      {submission.email}
                    </span>
                    <span className="flex items-center gap-1">
                      <Phone className="h-3 w-3" />
                      {submission.phone}
                    </span>
                  </div>
                </div>
              </div>
              <Badge className={statusColors[submission.status as keyof typeof statusColors]}>
                {submission.status.toLowerCase()}
              </Badge>
            </div>

            <div className="flex flex-wrap gap-2 mb-3">
              {submission.company && (
                <Badge variant="outline" className="gap-1">
                  <Building className="h-3 w-3" />
                  {submission.company}
                </Badge>
              )}
              {submission.service && <Badge variant="secondary">{submission.service}</Badge>}
              {submission.budget && (
                <Badge variant="outline" className="gap-1">
                  <DollarSign className="h-3 w-3" />
                  {submission.budget}
                </Badge>
              )}
            </div>

            <p className="text-sm text-muted-foreground mb-4">{submission.message}</p>

            <div className="flex flex-wrap items-center gap-2">
              <Button size="sm">
                <Reply className="mr-1 h-3 w-3" />
                Reply
              </Button>
              {submission.status === "UNREAD" && (
                <Button size="sm" variant="outline">
                  <Check className="mr-1 h-3 w-3" />
                  Mark as Read
                </Button>
              )}
              <span className="text-xs text-muted-foreground ml-auto">
                {new Date(submission.createdAt).toLocaleString()}
              </span>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button size="sm" variant="ghost">
                    <MoreHorizontal className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem>
                    <Mail className="mr-2 h-4 w-4" />
                    Send Email
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Phone className="mr-2 h-4 w-4" />
                    Call
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem className="text-destructive">
                    <Trash2 className="mr-2 h-4 w-4" />
                    Delete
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
