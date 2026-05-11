import { Schema, model, models } from "mongoose";

const resourceSchema = new Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    type: { type: String, enum: ["pdf", "slide"], required: true },
    fileUrl: { type: String, required: true },
    thumbnail: { type: String },
    category: { type: String, required: true },
    tutorialId: { type: String },
    createdBy: { type: String, required: true },
  },
  { timestamps: { createdAt: true, updatedAt: true } },
);

export const ResourceModel = models.Resource || model("Resource", resourceSchema);
