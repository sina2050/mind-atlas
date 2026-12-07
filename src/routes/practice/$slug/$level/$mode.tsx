import { createFileRoute, notFound } from "@tanstack/react-router";
import { QuizSession } from "@/components/quiz-session";
import { getPack, isLevel, isMode } from "@/lib/practice";

export const Route = createFileRoute("/practice/$slug/$level/$mode")({
  component: SessionPage,
});

function SessionPage() {
  const { slug, level, mode } = Route.useParams();
  const pack = getPack(slug);
  if (!pack || !isLevel(level) || !isMode(mode)) throw notFound();
  return <QuizSession slug={slug} level={level} mode={mode} />;
}
