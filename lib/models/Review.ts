import mongoose, { Schema, model, models } from "mongoose";

const ReviewSchema = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String }, // Added for internal use/moderation
    company: { type: String, required: true },
    position: { type: String, default: "Client" }, // Default if not provided
    rating: { type: Number, required: true, min: 1, max: 5 },
    comment: { type: String, required: true }, // Using 'comment' as per frontend
    image: { type: String },
    project: { type: String },
    date: { type: String },
    approved: { type: Boolean, default: false }, // For moderation
  },
  { timestamps: true }
);

const Review = models.Review || model("Review", ReviewSchema);

export default Review;
