import type { Metadata } from 'next';
import Link from 'next/link';
import RequirementForm from '@/components/RequirementForm';

export const metadata: Metadata = {
  title: 'Citi Housing Faisalabad FAQs — Rates, FDA & File Transfer',
  description:
    'Direct answers to buyer questions about Citi Housing Faisalabad plot prices, FDA approval per chak, Samundri Road vs Phase 1, installments, and file transfer.',
  alternates: { canonical: '/faqs/' },
};

const FAQS = [
  {
    q: 'How much is a 5 Marla plot in Citi Housing Faisalabad?',
    a: 'As of 3 Dec 2026, asking prices for 5 Marla plots are PKR 42.5–60 Lac on Samundri Road (Glow Park, Sports Arena, Blocks B–E), PKR 35–60 Lac in Phase 1 Sargodha Road, and PKR 20–27 Lac for Phase 2 Sargodha Road (Blocks AA–EE) files. Confirm live rates on WhatsApp 0302 8658450.',
  },
  {
    q: 'Is Citi Housing Faisalabad FDA approved?',
    a: 'On the official FDA Faisalabad private schemes list, CITI Housing Scheme Chak 234/RB (Samundri Road, 2,157 plots) and Chak 4&5/JB (Sargodha Road, 2,182 plots) are listed as Approved, while Citi Housing Phase-II Chak 4/JB is listed as Under Process. Always verify your plot’s exact chak and NOC reference.',
  },
  {
    q: 'What is the difference between Phase 1, Phase 2 Sargodha Road, and Samundri Road?',
    a: 'Phase 1 (Blocks A–G) is the settled Sargodha Road sector near M-4 Motorway. Samundri Road (officially Phase 2, Chak 234/RB) includes Blocks A–E, Glow Park, Sports Arena, Executive, and B Block Extension. Phase 2 Sargodha Road refers to Blocks AA–EE file sectors.',
  },
  {
    q: 'Can I buy a plot in Citi Housing on installments?',
    a: 'Most Phase 1 and Samundri Road resale plots require cash payment, while newer offerings such as B Block Extension (1.5-year plan) and select Glow Park / Sports Arena cuts have traded on installment schedules. Ask Property Bank for active installment inventory.',
  },
  {
    q: 'How do I verify a Citi Housing plot file before buying?',
    a: 'Bring the allotment letter and seller CNIC copy to the Citi Housing society transfer branch. Property Bank verifies the official ledger, cleared development dues, No Demand Certificate (NDC), and physical demarcation before token payment.',
  },
  {
    q: 'Who develops Citi Housing Faisalabad vs who runs Property Bank?',
    a: 'Citi Housing Faisalabad is developed by Citi Housing (Pvt) Ltd (citihousing.pk). Property Bank Real Estate (Owner: Asif Sadiq, Samundri Road) is an independent property consultancy assisting buyers and sellers in Citi Housing.',
  },
  {
    q: 'What is the rent of a 5 Marla and 10 Marla house in Citi Housing Faisalabad?',
    a: 'Market rental ranges in Dec 2026 sit around PKR 60,000–95,000 per month for a 5 Marla house and PKR 1.10–1.55 Lac per month for a 10 Marla double-storey house depending on block and furnishing.',
  },
  {
    q: 'How can overseas Pakistanis purchase safely?',
    a: 'We share unedited WhatsApp video walkthroughs of the exact street, official ledger scans, and assist with Consulate-attested Power of Attorney or family-member transfer and bank pay orders.',
  },
];

export default function FaqsPage() {
  return (
    <div className="max-w-5xl mx-auto px-3 sm:px-6 py-8 space-y-6">
      <div className="bg-white border border-stoneCream-200 rounded-3xl p-5 sm:p-8 space-y-2">
        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-emeraldDeep-950">
          Citi Housing Faisalabad — Frequently Asked Questions
        </h1>
        <p className="text-xs sm:text-sm text-slate-600">
          Direct, honest answers checked on 3 Dec 2026 by Property Bank Real Estate (0302 8658450).
        </p>
      </div>

      <div className="space-y-3">
        {FAQS.map((f) => (
          <section key={f.q} className="bg-white border border-stoneCream-200 rounded-2xl p-5 space-y-1.5 shadow-sm">
            <h2 className="font-extrabold text-sm sm:text-base text-emeraldDeep-950">{f.q}</h2>
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">{f.a}</p>
          </section>
        ))}
      </div>

      <div className="flex flex-wrap gap-2 text-xs font-bold">
        <Link href="/citi-housing-faisalabad-block-rates/" prefetch={false} className="px-4 py-2 rounded-xl bg-white border border-stoneCream-200">
          2026 Block Rates
        </Link>
        <Link href="/services/file-check-transfer/" prefetch={false} className="px-4 py-2 rounded-xl bg-white border border-stoneCream-200">
          FDA &amp; File Verification
        </Link>
        <Link href="/plots-for-sale-citi-housing-faisalabad/" prefetch={false} className="px-4 py-2 rounded-xl bg-emeraldDeep-800 text-white">
          Browse Live Plots
        </Link>
      </div>

      <RequirementForm />
    </div>
  );
}
