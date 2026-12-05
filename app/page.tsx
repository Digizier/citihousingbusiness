import { getHomeInitialData } from '@/lib/db';
import HomeClient from '@/components/HomeClient';

export default async function HomePage() {
  const initialData = await getHomeInitialData();

  return (
    <HomeClient
      initialBanners={initialData.banners}
      initialCategories={initialData.categories}
      initialLatest={initialData.latestProperties}
      initialFlashDeals={initialData.flashDeals}
      initialWeekPick={initialData.weekPick}
      initialSettings={initialData.settings}
    />
  );
}
