import { createFileRoute } from "@tanstack/react-router";
import { ExamReviewView } from "@/views/exam-review/ExamReviewView";

export const Route = createFileRoute("/_layout/exam-review/")({
  component: ExamReviewView,
});
