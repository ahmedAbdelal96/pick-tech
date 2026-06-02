import mongoose, { Schema, model, models } from "mongoose";

const ImageSchema = new Schema({
  url: { type: String, required: true },
  alt: { type: String, required: true },
  order: { type: Number, default: 0 },
});

const ProjectSchema = new Schema(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    description: { type: String, required: true },
    fullDescription: { type: String },
    company: { type: String, required: true },
    tools: { type: [String], default: [] },
    year: { type: Number, required: true },
    duration: { type: String },
    teamSize: { type: Number },
    projectUrl: { type: String },
    challenge: { type: String },
    solution: { type: String },
    results: { type: [String], default: [] },
    featured: { type: Boolean, default: false },
    status: {
      type: String,
      enum: ["PUBLISHED", "DRAFT", "ARCHIVED"],
      default: "DRAFT",
    },
    views: { type: Number, default: 0 },
    images: { type: [ImageSchema], default: [] },
    // For backward compatibility with the simple image string in some components
    image: { type: String }, 
    category: { type: String }, // Added based on page.tsx usage
  },
  { timestamps: true }
);

const Project = models.Project || model("Project", ProjectSchema);

export default Project;
