'use client';

import React, { useState } from 'react';
import { Send, CheckCircle2, MessageCircle } from 'lucide-react';
import { submitInquiry } from '@/lib/db';
import { buildWhatsAppHref } from '@/lib/utils';
import { trackEvent } from '@/lib/analytics';

export default function RequirementForm({
  whatsappNumber,
  compact = false,
}: {
  whatsappNumber?: string;
  compact?: boolean;
}) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [want, setWant] = useState('Plot');
  const [details, setDetails] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      setErrorMsg('Please enter your name and phone/WhatsApp number.');
      return;
    }

    setSubmitting(true);
    setErrorMsg('');
    try {
      await submitInquiry({
        name: name.trim(),
        phone: phone.trim(),
        type: 'Requirement Form',
        preferred_size: want,
        message: `[REQUIREMENT FORM] Looking for: ${want}. ${details.trim() || 'Requesting matching options in Citi Housing Faisalabad.'}`,
      });

      const waUrl = buildWhatsAppHref(
        `Assalam-o-Alaikum Property Bank (Asif Sadiq),\nName: ${name.trim()}\nPhone: ${phone.trim()}\nLooking for: ${want} in Citi Housing Faisalabad.\nDetails: ${details.trim() || 'Please share available options & live rates.'}`,
        whatsappNumber
      );

      trackEvent('whatsapp', { id: 'requirement-form', title: `Requirement: ${want}` });
      setSuccess(true);
      window.open(waUrl, '_blank', 'noopener,noreferrer');
      setName('');
      setPhone('');
      setDetails('');
    } catch (err: any) {
      setErrorMsg(err.message || 'Submission failed. Please call 0302 8658450.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-emeraldDeep-900 text-white rounded-3xl p-5 sm:p-7 border border-emeraldDeep-700 shadow-xl">
      <div className={compact ? 'space-y-2 mb-4' : 'space-y-2 mb-5'}>
        <span className="inline-block px-3 py-1 rounded-full bg-brassGold-500/20 text-brassGold-300 border border-brassGold-400/30 text-[11px] font-bold uppercase tracking-wider">
          Direct Requirement Desk
        </span>
        <h2 className="font-serif text-xl sm:text-2xl font-bold text-white leading-snug">
          Looking for property in Citi Housing Faisalabad? Let Property Bank find it for you.
        </h2>
        <p className="text-xs sm:text-sm text-stoneCream-200/80">
          Tell Asif Sadiq what you need. Your requirement saves straight to our desk and opens WhatsApp 0302 8658450 immediately.
        </p>
      </div>

      {success ? (
        <div className="bg-emeraldDeep-800/80 border border-emerald-500/40 rounded-2xl p-4 space-y-2">
          <div className="flex items-center gap-2 text-emerald-300 font-bold text-sm">
            <CheckCircle2 className="w-5 h-5" />
            <span>Requirement Saved &amp; Ready on WhatsApp</span>
          </div>
          <p className="text-xs text-stoneCream-100">
            Our team at Samundri Road office will share verified options matching your budget.
          </p>
          <button
            type="button"
            onClick={() => setSuccess(false)}
            className="text-xs font-bold text-brassGold-300 underline"
          >
            Submit another requirement
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <input
              id="req-name"
              name="reqName"
              aria-label="Your Full Name"
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your Full Name *"
              className="w-full min-h-[44px] rounded-xl bg-emeraldDeep-950/70 border border-emeraldDeep-700 px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder:text-stoneCream-200/50 focus:outline-none focus:ring-2 focus:ring-brassGold-400"
            />
            <input
              id="req-phone"
              name="reqPhone"
              aria-label="Phone or WhatsApp Number"
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Phone / WhatsApp (03xx...) *"
              className="w-full min-h-[44px] rounded-xl bg-emeraldDeep-950/70 border border-emeraldDeep-700 px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder:text-stoneCream-200/50 focus:outline-none focus:ring-2 focus:ring-brassGold-400"
            />
            <select
              id="req-type"
              name="reqType"
              value={want}
              onChange={(e) => setWant(e.target.value)}
              aria-label="Property requirement type"
              className="w-full min-h-[44px] rounded-xl bg-emeraldDeep-950/70 border border-emeraldDeep-700 px-3.5 py-2.5 text-xs sm:text-sm text-white focus:outline-none focus:ring-2 focus:ring-brassGold-400"
            >
              <option value="Plot">Plot (5M / 7M / 10M / 1K)</option>
              <option value="House">House / Villa</option>
              <option value="Investment">Investment / Plot File</option>
              <option value="Commercial">Commercial Plot / Shop</option>
              <option value="Rental">House or Apartment for Rent</option>
            </select>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              id="req-details"
              name="reqDetails"
              aria-label="Preferred block, size and budget"
              type="text"
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              placeholder="Preferred block, size & budget (e.g. 5 Marla Glow Park under 50 Lac)"
              className="flex-1 min-h-[44px] rounded-xl bg-emeraldDeep-950/70 border border-emeraldDeep-700 px-3.5 py-2.5 text-xs sm:text-sm text-white placeholder:text-stoneCream-200/50 focus:outline-none focus:ring-2 focus:ring-brassGold-400"
            />
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-brassGold-500 hover:bg-brassGold-400 text-emeraldDeep-950 font-extrabold text-xs sm:text-sm transition-colors disabled:opacity-60 whitespace-nowrap min-h-[44px]"
            >
              <MessageCircle className="w-4 h-4" />
              <span>{submitting ? 'Sending...' : 'Save & Send to WhatsApp'}</span>
              <Send className="w-3.5 h-3.5" />
            </button>
          </div>
          {errorMsg && <p className="text-xs text-red-300 font-semibold">{errorMsg}</p>}
        </form>
      )}
    </div>
  );
}
