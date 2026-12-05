import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Admin Control Center',
  description: 'Property Bank Real Estate administrative portal.',
  robots: {
    index: false,
    follow: false,
    googleBot: { index: false, follow: false },
  },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
