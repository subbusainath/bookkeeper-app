import { createFileRoute } from '@tanstack/react-router';
import { BuilderClient } from '@/components/builder/builder-client';

export const Route = createFileRoute('/_authed/builder/$id')({
  component: BuilderPage,
  head: () => ({ meta: [{ title: 'Resume Builder | ResumeForge' }] }),
});

function BuilderPage() {
  const { id } = Route.useParams();
  // Builder overrides the dashboard layout — it renders full-screen
  return <BuilderClient resumeId={id} />;
}
