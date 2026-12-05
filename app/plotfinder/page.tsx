import { getProperties } from '@/lib/db';
import PlotFinderClient from '@/components/PlotFinderClient';

export default async function PlotFinderPage() {
  const initialRes = await getProperties({ limit: 8 });
  return <PlotFinderClient initialItems={initialRes.data} />;
}
