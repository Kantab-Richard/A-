import { Schema, model, models } from "mongoose";

const quizSchema = new Schema(
  {
    tutorialId: { type: String, required: true, index: true },
    question: { type: String, required: true },
    options: { type: [String], required: true },
    answer: { type: String, required: true },
    explanation: { type: String, required: true },
  },
  { timestamps: true },
);

export const QuizModel = models.Quiz || model("Quiz", quizSchema);
