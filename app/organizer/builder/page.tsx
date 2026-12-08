import { EventBuilderClient } from '@/components/EventBuilderClient';

export default async function EventBuilderPage({
  searchParams,
}: {
  searchParams: Promise<{ id?: string }>;
}) {
  const { id } = await searchParams;
  return <EventBuilderClient eventId={id} />;
}
