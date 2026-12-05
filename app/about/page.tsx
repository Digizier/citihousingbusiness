import type { Metadata } from 'next';
import Link from 'next/link';
import { Star, MapPin, Phone, ShieldCheck, ExternalLink, Clock, Award, UserCheck, FileCheck2 } from 'lucide-react';
import { BUSINESS_IDENTITY, buildRouteMetadata } from '@/lib/constants';
import { MONTHLY_SERVICE_CHARGES_ROWS } from '@/lib/rates-data';
import { buildBreadcrumbJsonLd } from '@/lib/seo-schema';

const PAGE_DESC =
  'Established 2017 — About Asif Sadiq & Property Bank Real Estate at Office 11 AA Commercial, Citi Housing Samundri Road, Faisalabad (363 reviews).';

export const metadata: Metadata = buildRouteMetadata({
  pageTitle: 'About Asif Sadiq (Est. 2017)',
  description: PAGE_DESC,
  canonicalPath: '/about/',
});

export default function AboutPage() {
  const breadcrumbSchema = buildBreadcrumbJsonLd([
    { name: 'Home', url: '/' },
    { name: 'About Us', url: '/about/' },
  ]);

  const personSchema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${BUSINESS_IDENTITY.siteUrl}/about/#asif-sadiq`,
    name: BUSINESS_IDENTITY.owner,
    jobTitle: 'Founder & Principal Property Consultant',
    worksFor: { '@id': `${BUSINESS_IDENTITY.siteUrl}/#organization` },
    telephone: BUSINESS_IDENTITY.phoneTel,
    email: BUSINESS_IDENTITY.email,
    sameAs: [BUSINESS_IDENTITY.zameenUrl, BUSINESS_IDENTITY.facebookUrl],
  };

  return (
    <div className="max-w-5xl mx-auto px-3 sm:px-6 py-8 space-y-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema).replace(/</g, '\\u003c') }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema).replace(/</g, '\\u003c') }}
      />

      <div className="bg-white border border-stoneCream-200 rounded-3xl p-6 sm:p-8 space-y-5 shadow-sm">
        <div className="flex items-center gap-3">
          <img src="/logo.webp" alt="Property Bank Real Estate" width={64} height={64} className="w-16 h-16 object-contain" />
          <div>
            <span className="inline-flex items-center gap-1 text-xs font-bold text-brassGold-700">
              <ShieldCheck className="w-4 h-4" />
              {BUSINESS_IDENTITY.disclaimer}
            </span>
            <h1 className="font-serif text-2xl sm:text-3xl font-bold text-emeraldDeep-950 mt-1">
              About Property Bank Real Estate Faisalabad (Est. {BUSINESS_IDENTITY.establishedYear})
            </h1>
          </div>
        </div>

        <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
          Established in <strong>{BUSINESS_IDENTITY.establishedYear}</strong> and led by founder and principal consultant <strong>{BUSINESS_IDENTITY.owner}</strong>, Property Bank Real Estate operates from <strong>{BUSINESS_IDENTITY.address}</strong>. For over nine years, our Samundri Road advisory desk has guided local families and overseas Pakistanis through transparent residential plots, custom houses, commercial plazas, rentals, and plot file transfers across Citi Housing Samundri Road and Sargodha Road.
        </p>

        <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
          Property Bank Real Estate is an <strong>independent consultancy</strong> with all site rights owned exclusively by Asif Sadiq — we are not the official developer portal of{' '}
          <a href={BUSINESS_IDENTITY.officialReferences.developerUrl} target="_blank" rel="noopener noreferrer" className="font-bold text-emeraldDeep-800 underline">
            Citi Housing (Pvt) Ltd (citihousing.pk)
          </a>
          . Every transaction follows strict due diligence: verifying original allotment letters, official society ledger balance, No Demand Certificate (NDC) status, chak-wise approval status on the{' '}
          <a href={BUSINESS_IDENTITY.officialReferences.fdaSchemesUrl} target="_blank" rel="noopener noreferrer" className="font-bold text-emeraldDeep-800 underline">
            FDA Private Schemes Registry
          </a>
          , and physical ground demarcation prior to any token payment.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2">
          <div className="p-4 rounded-2xl bg-stoneCream-50 border border-stoneCream-200">
            <div className="text-xs text-slate-500 font-bold uppercase">Established</div>
            <div className="text-lg font-extrabold text-emeraldDeep-950 flex items-center gap-1.5 mt-1">
              <Award className="w-5 h-5 text-brassGold-600" />
              <span>Since {BUSINESS_IDENTITY.establishedYear}</span>
            </div>
            <p className="text-[11px] text-slate-600 mt-1">Dedicated Samundri &amp; Sargodha Rd Desk</p>
          </div>

          <div className="p-4 rounded-2xl bg-stoneCream-50 border border-stoneCream-200">
            <div className="text-xs text-slate-500 font-bold uppercase">Google Business Profile</div>
            <div className="text-lg font-extrabold text-emeraldDeep-950 flex items-center gap-1.5 mt-1">
              <Star className="w-5 h-5 fill-brassGold-500 text-brassGold-500" />
              <span>4.5 ★ (363 Reviews)</span>
            </div>
            <a href={BUSINESS_IDENTITY.googleReviewUrl} target="_blank" rel="noopener noreferrer" className="text-xs font-bold text-emeraldDeep-800 inline-flex items-center gap-1 mt-1 hover:underline">
              <span>Search Google Profile</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>

          <div className="p-4 rounded-2xl bg-stoneCream-50 border border-stoneCream-200">
            <div className="text-xs text-slate-500 font-bold uppercase">Office Hours</div>
            <div className="text-xs font-bold text-emeraldDeep-950 mt-1 flex items-start gap-1.5">
              <Clock className="w-4 h-4 text-brassGold-600 flex-shrink-0" />
              <span>Mon–Sat: 11 AM – 7 PM (Closed Sunday &amp; 25 Dec)</span>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-stoneCream-50 border border-stoneCream-200">
            <div className="text-xs text-slate-500 font-bold uppercase">24/7 Helpline &amp; Office</div>
            <div className="text-base font-extrabold text-emeraldDeep-950 mt-1 flex items-center gap-1.5">
              <Phone className="w-4 h-4 text-brassGold-600" />
              <a href={`tel:${BUSINESS_IDENTITY.phoneTel}`}>{BUSINESS_IDENTITY.phoneDisplay}</a>
            </div>
            <p className="text-[11px] text-slate-600 mt-1 flex items-start gap-1">
              <MapPin className="w-3.5 h-3.5 text-brassGold-600 flex-shrink-0 mt-0.5" />
              <span>Office 11 AA Commercial, Main Commercial Market</span>
            </p>
          </div>
        </div>

        {/* Author & Principal Consultant E-E-A-T Bio */}
        <section id="asif-sadiq" className="rounded-2xl bg-stoneCream-50 border border-stoneCream-200 p-5 grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
          <div className="md:col-span-5">
            <img
              src="/images/real-gate.webp"
              alt="Citi Housing Samundri Road entrance belt near Property Bank Office 11 AA Commercial"
              width={800}
              height={500}
              className="w-full h-48 object-cover rounded-2xl border border-stoneCream-200"
            />
            <p className="text-[11px] text-slate-500 mt-1.5">
              Citi Housing Samundri Road entrance belt — near Office 11 AA Commercial, Main Commercial Market.
            </p>
          </div>
          <div className="md:col-span-7 space-y-2.5">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-emeraldDeep-800">
              <UserCheck className="w-4 h-4 text-brassGold-600" />
              <span>Author &amp; Principal Market Reviewer</span>
            </div>
            <h2 className="font-serif text-xl font-bold text-emeraldDeep-950">
              Asif Sadiq — Principal Consultant (Since 2017)
            </h2>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">
              Every block rate table, FDA Chak verification note, and guide published on citihousingbusiness.com is reviewed by <strong>Asif Sadiq</strong> based on physical deal closings, society transfer-counter ledger printouts, and owner mandates handled at Office 11 AA Commercial. Our agency also maintains an active verified agency presence on Zameen under <em>Property Bank And Developer</em>.
            </p>
            <ul className="text-xs text-slate-700 space-y-1">
              <li className="flex items-center gap-1.5">
                <FileCheck2 className="w-3.5 h-3.5 text-emeraldDeep-700 flex-shrink-0" />
                <span>Direct society transfer-branch attendance for ledger, NDC &amp; biometric handover</span>
              </li>
              <li className="flex items-center gap-1.5">
                <FileCheck2 className="w-3.5 h-3.5 text-emeraldDeep-700 flex-shrink-0" />
                <span>Zero anonymous public listing spam — 100% desk-curated inventory</span>
              </li>
            </ul>
          </div>
        </section>

        <div className="pt-2 space-y-2">
          <h2 className="font-extrabold text-base text-emeraldDeep-950">Society Utility Service Charges Reference</h2>
          <p className="text-xs text-slate-600">
            Residents and plot owners pay monthly society maintenance charges based on plot size — charges double once construction completes:
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-emeraldDeep-900 text-white">
                  <th className="p-2.5">Size</th>
                  <th className="p-2.5">Plot Monthly Fee</th>
                  <th className="p-2.5">Home Monthly Fee (Double)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stoneCream-200">
                {MONTHLY_SERVICE_CHARGES_ROWS.map((r) => (
                  <tr key={r[0]}>
                    <td className="p-2.5 font-bold">{r[0]}</td>
                    <td className="p-2.5">{r[1]}</td>
                    <td className="p-2.5 font-semibold text-emeraldDeep-800">{r[2]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="flex flex-wrap gap-3 pt-2">
          <a href={BUSINESS_IDENTITY.zameenUrl} target="_blank" rel="noopener noreferrer" className="min-h-[44px] inline-flex items-center px-4 py-2 rounded-xl bg-stoneCream-100 text-xs font-bold text-emeraldDeep-900">
            Property Bank And Developer (Zameen Profile) ↗
          </a>
          <a href={BUSINESS_IDENTITY.facebookUrl} target="_blank" rel="noopener noreferrer" className="min-h-[44px] inline-flex items-center px-4 py-2 rounded-xl bg-stoneCream-100 text-xs font-bold text-emeraldDeep-900">
            Facebook Page ↗
          </a>
          <Link href="/contact/" prefetch={false} className="min-h-[44px] inline-flex items-center px-4 py-2 rounded-xl bg-emeraldDeep-800 text-white text-xs font-bold">
            Visit Office 11 AA Commercial →
          </Link>
        </div>
      </div>
    </div>
  );
}
