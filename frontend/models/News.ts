import { Schema, model, models } from "mongoose";

const newsSchema = new Schema(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true, index: true },
    content: { type: String, required: true },
    excerpt: { type: String, required: true },
    category: { type: String, enum: ["WAEC", "BECE", "NOVDEC", "TERTIARY", "TECH", "CAMPUS"], required: true },
    image: { type: String, required: true },
    author: { type: String, required: true },
    published: { type: Boolean, default: false },
    views: { type: Number, default: 0 },
    tags: { type: [String], default: [] },
  },
  { timestamps: true },
);

export const NewsModel = models.News || model("News", newsSchema);
