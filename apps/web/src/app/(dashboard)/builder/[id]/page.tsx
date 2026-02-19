import { BuilderClient } from '@/components/builder/builder-client';

interface BuilderPageProps {
  params: Promise<{ id: string }>;
}

export default async function BuilderPage({ params }: BuilderPageProps) {
  const { id } = await params;
  return <BuilderClient resumeId={id} />;
}
