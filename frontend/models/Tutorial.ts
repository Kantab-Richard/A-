import { Schema, model, models } from "mongoose";

const tutorialSectionSchema = new Schema(
  {
    heading: { type: String, required: true },
    body: { type: String, required: true },
    exampleTitle: { type: String, required: true },
    code: { type: String, required: true },
    language: { type: String, enum: ["html", "css", "javascript"], required: true },
  },
  { _id: false },
);

const tutorialSchema = new Schema(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true, index: true },
    category: { type: String, required: true },
    description: { type: String, required: true },
    level: { type: String, required: true },
    duration: { type: String, required: true },
    content: { type: [tutorialSectionSchema], default: [] },
    resourceIds: { type: [String], default: [] },
    references: { type: [String], default: [] },
  },
  { timestamps: true },
);

export const TutorialModel = models.Tutorial || model("Tutorial", tutorialSchema);
