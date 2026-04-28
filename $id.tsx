import { createFileRoute } from "@tanstack/react-router";
import { SelectedExamReviewView } from "@/views/exam-review/SelectedExamReviewView";

export const Route = createFileRoute("/_layout/exam-review/$id")({
  component: SelectedExamReviewView,
});
