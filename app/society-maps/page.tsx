import { getSocieties } from '@/lib/db';
import SocietyMapsClient from '@/components/SocietyMapsClient';

export default async function SocietyMapsPage() {
  const societies = await getSocieties(true);
  return <SocietyMapsClient initialSocieties={societies} />;
}
