'use client';

import React, { useState } from 'react';
import { BellRing, CheckCircle2 } from 'lucide-react';
import { submitPropertyAlert } from '@/lib/db';

export default function PropertyAlertBox({ purpose = 'buy' }: { purpose?: 'buy' | 'rent' }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [size, setSize] = useState('5 Marla');
  const [block, setBlock] = useState('Samundri Road (Any Block)');
  const [budget, setBudget] = useState('');
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [err, setErr] = useState('');

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      setErr('Name and WhatsApp number are required.');
      return;
    }
    setLoading(true);
    setErr('');
    try {
      await submitPropertyAlert({
        name: name.trim(),
        phone: phone.trim(),
        preferred_purpose: purpose,
        preferred_size: size,
        preferred_block: block,
        max_budget: budget.trim(),
      });
      setDone(true);
      setName('');
      setPhone('');
      setBudget('');
    } catch (e: any) {
      setErr(e.message || 'Subscription failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white border border-stoneCream-200 rounded-3xl p-5 sm:p-6 shadow-sm">
      <div className="flex items-start gap-3 mb-4">
        <div className="w-10 h-10 rounded-2xl bg-brassGold-100 text-brassGold-700 flex items-center justify-center flex-shrink-0">
          <BellRing className="w-5 h-5" />
        </div>
        <div>
          <h2 className="font-extrabold text-base sm:text-lg text-emeraldDeep-950">
            {purpose === 'rent' ? 'New Rental House & Apartment Alert' : 'New Property Alert Subscription'}
          </h2>
          <p className="text-xs text-slate-600">
            {purpose === 'rent'
              ? 'Get notified on WhatsApp when a 5 Marla, 10 Marla house or apartment becomes available for rent in your target block.'
              : 'Get notified first when a direct owner 5 Marla, 10 Marla, or 1 Kanal plot matches your target block & budget.'}
          </p>
        </div>
      </div>

      {done ? (
        <div className="p-3.5 rounded-2xl bg-emeraldDeep-50 border border-emeraldDeep-200 text-xs text-emeraldDeep-900 flex items-center gap-2 font-bold">
          <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
          <span>Alert activated! Property Bank will message you on WhatsApp when matching inventory arrives.</span>
        </div>
      ) : (
        <form onSubmit={handleSubscribe} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          <input
            id="alert-name"
            name="alertName"
            aria-label="Your Name"
            type="text"
            required
            placeholder="Your Name *"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="min-h-[44px] rounded-xl bg-stoneCream-50 border border-stoneCream-200 px-3 py-2.5 text-xs font-medium"
          />
          <input
            id="alert-phone"
            name="alertPhone"
            aria-label="WhatsApp Number"
            type="tel"
            required
            placeholder="WhatsApp No (03xx...) *"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="min-h-[44px] rounded-xl bg-stoneCream-50 border border-stoneCream-200 px-3 py-2.5 text-xs font-medium"
          />
          <select
            id="alert-size"
            name="alertSize"
            value={size}
            onChange={(e) => setSize(e.target.value)}
            aria-label="Preferred Plot or House Size"
            className="min-h-[44px] rounded-xl bg-stoneCream-50 border border-stoneCream-200 px-3 py-2.5 text-xs font-semibold"
          >
            <option value="5 Marla">5 Marla</option>
            <option value="7 Marla">7 Marla</option>
            <option value="10 Marla">10 Marla</option>
            <option value="1 Kanal">1 Kanal</option>
            {purpose === 'rent' ? (
              <option value="Apartment">2-Bed Apartment</option>
            ) : (
              <>
                <option value="2 Kanal">2 Kanal</option>
                <option value="4/5 Marla Commercial">Commercial Plot</option>
              </>
            )}
          </select>
          <select
            id="alert-block"
            name="alertBlock"
            value={block}
            onChange={(e) => setBlock(e.target.value)}
            aria-label="Preferred Block or Road"
            className="min-h-[44px] rounded-xl bg-stoneCream-50 border border-stoneCream-200 px-3 py-2.5 text-xs font-semibold"
          >
            <option value="Samundri Road (Any Block)">Samundri Road (Any)</option>
            <option value="Glow Park Block">Glow Park (B Block Ext)</option>
            <option value="Sports Arena Block">Sports Arena (2-Yr Installment)</option>
            <option value="Executive Block">Executive Block</option>
            <option value="Phase 1 Sargodha Road">Phase 1 Sargodha Road</option>
            <option value="Phase 2 Sargodha Road">Phase 2 Sargodha Road (AA–EE)</option>
          </select>
          <button
            type="submit"
            disabled={loading}
            className="min-h-[44px] rounded-xl bg-emeraldDeep-800 hover:bg-emeraldDeep-900 text-white font-bold text-xs py-2.5 px-4 transition-colors"
          >
            {loading ? 'Saving...' : 'Activate Alert'}
          </button>
          {err && <p className="sm:col-span-2 lg:col-span-5 text-xs text-red-600 font-semibold">{err}</p>}
        </form>
      )}
    </div>
  );
}
