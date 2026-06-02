import { NextResponse } from "next/server";
import connectDB from "@/lib/db";
import Project from "@/lib/models/Project";
import Review from "@/lib/models/Review";

const projects = [
  {
    title: "E-Commerce Platform",
    slug: "e-commerce-platform",
    description:
      "A full-featured online store with payment integration, inventory management, and real-time analytics dashboard.",
    company: "ShopCo",
    tools: ["Next.js", "Stripe", "MongoDB", "Tailwind CSS"],
    year: 2024,
    featured: true,
    status: "PUBLISHED",
    views: 1250,
    images: [{ url: "/modern-ecommerce-dashboard.png", alt: "E-Commerce Dashboard", order: 0 }],
    image: "/modern-ecommerce-dashboard.png",
    category: "Web",
    createdAt: new Date("2024-01-15"),
  },
  {
    title: "Healthcare Mobile App",
    slug: "healthcare-mobile-app",
    description:
      "Telemedicine app connecting patients with doctors through video consultations and appointment scheduling.",
    company: "HealthTech Inc",
    tools: ["React Native", "Firebase", "WebRTC", "Node.js"],
    year: 2023,
    featured: true,
    status: "PUBLISHED",
    views: 890,
    images: [{ url: "/healthcare-mobile-app.png", alt: "Healthcare App", order: 0 }],
    image: "/healthcare-mobile-app.png",
    category: "Mobile",
    createdAt: new Date("2023-08-20"),
  },
  {
    title: "CRM Dashboard",
    slug: "crm-dashboard",
    description:
      "Comprehensive customer relationship management system with advanced reporting and automation features.",
    company: "SalesPro",
    tools: ["React", "Node.js", "PostgreSQL", "Chart.js"],
    year: 2023,
    featured: true,
    status: "PUBLISHED",
    views: 720,
    images: [{ url: "/crm-dashboard-analytics-interface.jpg", alt: "CRM Dashboard", order: 0 }],
    image: "/crm-dashboard-analytics-interface.jpg",
    category: "Web",
    createdAt: new Date("2023-06-10"),
  },
  {
    title: "Inventory Management System",
    slug: "inventory-management",
    description: "Desktop application for warehouse management with barcode scanning and real-time stock tracking.",
    company: "LogiCorp",
    tools: ["Electron", "React", "SQLite", "Node.js"],
    year: 2023,
    featured: false,
    status: "PUBLISHED",
    views: 450,
    images: [{ url: "/inventory-management-desktop-app.jpg", alt: "Inventory System", order: 0 }],
    image: "/inventory-management-desktop-app.jpg",
    category: "Desktop",
    createdAt: new Date("2023-04-05"),
  },
  {
    title: "Real Estate Platform",
    slug: "real-estate-platform",
    description: "Property listing and management platform with virtual tours and mortgage calculator.",
    company: "PropTech Solutions",
    tools: ["Next.js", "Prisma", "PostgreSQL", "Three.js"],
    year: 2024,
    featured: false,
    status: "PUBLISHED",
    views: 320,
    images: [{ url: "/real-estate-website.png", alt: "Real Estate Platform", order: 0 }],
    image: "/real-estate-website.png",
    category: "Web",
    createdAt: new Date("2024-02-28"),
  },
  {
    title: "Fitness Tracking App",
    slug: "fitness-tracking-app",
    description: "Mobile app for tracking workouts, nutrition, and health metrics with AI-powered insights.",
    company: "FitLife",
    tools: ["Flutter", "Firebase", "TensorFlow Lite"],
    year: 2024,
    featured: false,
    status: "PUBLISHED",
    views: 280,
    images: [{ url: "/fitness-tracking-app.png", alt: "Fitness App", order: 0 }],
    image: "/fitness-tracking-app.png",
    category: "Mobile",
    createdAt: new Date("2024-03-15"),
  },
];

const reviews = [
  {
    name: "Sarah Johnson",
    company: "TechStart Inc.",
    position: "CEO",
    rating: 5,
    comment:
      "Pick Tech transformed our vision into reality. Their team's expertise in modern web technologies delivered a platform that exceeded our expectations. The attention to detail and commitment to quality is remarkable.",
    image: "/professional-woman-portrait.png",
    project: "E-Commerce Platform",
    date: "2024-01-15",
  },
  {
    name: "Michael Chen",
    company: "HealthFirst",
    position: "CTO",
    rating: 5,
    comment:
      "Working with Pick Tech on our healthcare app was a fantastic experience. They understood the complexities of HIPAA compliance and delivered a secure, user-friendly application that our patients love.",
    image: "/professional-asian-man.png",
    project: "Healthcare Mobile App",
    date: "2024-02-20",
  },
  {
    name: "Emily Rodriguez",
    company: "EduLearn",
    position: "Founder",
    rating: 5,
    comment:
      "The learning management system Pick Tech built for us has revolutionized how we deliver online education. Their technical expertise combined with understanding of educational needs made all the difference.",
    image: "/latina-professional-portrait.png",
    project: "Learning Platform",
    date: "2024-03-10",
  },
  {
    name: "David Park",
    company: "FinanceHub",
    position: "Director of Technology",
    rating: 4,
    comment:
      "Pick Tech delivered a robust financial dashboard that handles complex data visualization with ease. Their team was professional, communicative, and met all our deadlines.",
    image: "/professional-man-portrait-korean.jpg",
    project: "Financial Dashboard",
    date: "2024-03-25",
  },
  {
    name: "Lisa Thompson",
    company: "RetailMax",
    position: "VP of Digital",
    rating: 5,
    comment:
      "Our inventory management system from Pick Tech has streamlined our operations significantly. The custom integrations they built work flawlessly with our existing infrastructure.",
    image: "/professional-blonde-woman.png",
    project: "Inventory System",
    date: "2024-04-05",
  },
  {
    name: "James Wilson",
    company: "LogiTech Solutions",
    position: "Operations Manager",
    rating: 5,
    comment:
      "The logistics platform Pick Tech developed has improved our delivery efficiency by 40%. Their team's deep understanding of supply chain challenges was evident throughout the project.",
    image: "/professional-man-portrait.png",
    project: "Logistics Platform",
    date: "2024-04-20",
  },
];

export async function GET() {
  try {
    await connectDB();

    // Clear existing data
    await Project.deleteMany({});
    await Review.deleteMany({});

    // Insert new data
    await Project.insertMany(projects);
    await Review.insertMany(reviews);

    return NextResponse.json({ message: "Database seeded successfully" });
  } catch (error) {
    console.error("Error seeding database:", error);
    return NextResponse.json({ error: "Failed to seed database" }, { status: 500 });
  }
}
