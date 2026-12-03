'use client';

import React, { useState } from 'react';
import { Upload, CheckCircle2, MessageCircle } from 'lucide-react';
import { submitInquiry } from '@/lib/db';
import { uploadWebpImageToBucket } from '@/lib/image-compressor';
import { CITI_PHASES, AREA_UNITS } from '@/lib/constants';
import { buildWhatsAppHref } from '@/lib/utils';

export default function PostListingPage() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [title, setTitle] = useState('');
  const [purpose, setPurpose] = useState<'buy' | 'rent'>('buy');
  const [type, setType] = useState('Plots');
  const [phase, setPhase] = useState<string>(CITI_PHASES[0]);
  const [location, setLocation] = useState('');
  const [price, setPrice] = useState('');
  const [areaSize, setAreaSize] = useState('5');
  const [areaUnit, setAreaUnit] = useState(AREA_UNITS[0]);
  const [description, setDescription] = useState('');
  const [images, setImages] = useState<string[]>([]);
  const [uploading, setUploading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [err, setErr] = useState('');

  const handleFiles = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    setUploading(true);
    try {
      const urls = await Promise.all(
        Array.from(files).map((f) => uploadWebpImageToBucket(f, 'property-images', { maxWidth: 1400, maxSizeKb: 160 }))
      );
      setImages((prev) => [...prev, ...urls]);
    } catch (e: any) {
      setErr(e.message || 'Image compression/upload failed');
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !title.trim() || !price) {
      setErr('Please fill all required fields.');
      return;
    }
    setSubmitting(true);
    setErr('');
    try {
      await submitInquiry({
        name: name.trim(),
        phone: phone.trim(),
        type: 'Listing Submission',
        property_title: `Client Listing: ${title.trim()}`,
        message: `[PROPERTY SUBMISSION] ${description.trim()}`,
        listing_data: {
          title: title.trim(),
          purpose,
          type,
          society_phase: phase,
          location: location.trim() || phase,
          city: 'Faisalabad',
          price: Number(price),
          area_size: Number(areaSize) || 5,
          area_unit: areaUnit,
          description: description.trim(),
          thumbnail_url: images[0] || '',
          images,
        },
      });
      setDone(true);
    } catch (e: any) {
      setErr(e.message || 'Submission failed');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-3 sm:px-6 py-8 space-y-6">
      <div className="bg-white border border-stoneCream-200 rounded-3xl p-5 sm:p-8 space-y-2">
        <h1 className="font-serif text-2xl sm:text-3xl font-bold text-emeraldDeep-950">
          Sell or Rent Your Citi Housing Property
        </h1>
        <p className="text-xs sm:text-sm text-slate-600">
          Submit your plot or house directly to Property Bank Real Estate (Asif Sadiq). Uploaded photos are automatically compressed to lightweight WebP.
        </p>
      </div>

      {done ? (
        <div className="bg-white border border-emerald-200 rounded-3xl p-6 text-center space-y-3">
          <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
          <h2 className="font-bold text-lg text-emeraldDeep-950">Listing Submitted for Review</h2>
          <p className="text-xs sm:text-sm text-slate-600">
            Our Samundri Road office will verify your allotment details and publish your listing after owner confirmation.
          </p>
          <a
            href={buildWhatsAppHref(`Assalam-o-Alaikum Property Bank, I just submitted my property "${title}" on CitiHousingBusiness.com.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#25D366] text-white text-xs font-extrabold"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Confirm on WhatsApp 0302 8658450</span>
          </a>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="bg-white border border-stoneCream-200 rounded-3xl p-5 sm:p-7 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input type="text" required placeholder="Owner / Contact Name *" value={name} onChange={(e) => setName(e.target.value)} className="rounded-xl bg-stoneCream-50 border border-stoneCream-200 px-3.5 py-2.5 text-xs sm:text-sm" />
            <input type="tel" required placeholder="WhatsApp / Mobile (03xx...) *" value={phone} onChange={(e) => setPhone(e.target.value)} className="rounded-xl bg-stoneCream-50 border border-stoneCream-200 px-3.5 py-2.5 text-xs sm:text-sm" />
          </div>

          <input type="text" required placeholder="Property Title (e.g. 5 Marla Plot Block E Samundri Road) *" value={title} onChange={(e) => setTitle(e.target.value)} className="w-full rounded-xl bg-stoneCream-50 border border-stoneCream-200 px-3.5 py-2.5 text-xs sm:text-sm" />

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            <select value={purpose} onChange={(e) => setPurpose(e.target.value as 'buy' | 'rent')} className="rounded-xl bg-stoneCream-50 border border-stoneCream-200 px-3 py-2.5 text-xs font-semibold">
              <option value="buy">For Sale</option>
              <option value="rent">For Rent</option>
            </select>
            <select value={type} onChange={(e) => setType(e.target.value)} className="rounded-xl bg-stoneCream-50 border border-stoneCream-200 px-3 py-2.5 text-xs font-semibold">
              <option value="Plots">Plot / File</option>
              <option value="Homes">House / Villa</option>
              <option value="Commercial">Commercial</option>
              <option value="Flats">Flat / Portion</option>
            </select>
            <select value={phase} onChange={(e) => setPhase(e.target.value)} className="col-span-2 sm:col-span-1 rounded-xl bg-stoneCream-50 border border-stoneCream-200 px-3 py-2.5 text-xs font-semibold">
              {CITI_PHASES.map((ph) => <option key={ph} value={ph}>{ph}</option>)}
            </select>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <input type="number" required placeholder="Demand Price (PKR) *" value={price} onChange={(e) => setPrice(e.target.value)} className="rounded-xl bg-stoneCream-50 border border-stoneCream-200 px-3.5 py-2.5 text-xs sm:text-sm" />
            <input type="number" step={0.5} placeholder="Area Size" value={areaSize} onChange={(e) => setAreaSize(e.target.value)} className="rounded-xl bg-stoneCream-50 border border-stoneCream-200 px-3.5 py-2.5 text-xs sm:text-sm" />
            <select value={areaUnit} onChange={(e) => setAreaUnit(e.target.value)} className="rounded-xl bg-stoneCream-50 border border-stoneCream-200 px-3 py-2.5 text-xs font-semibold">
              {AREA_UNITS.map((u) => <option key={u} value={u}>{u}</option>)}
            </select>
          </div>

          <input type="text" placeholder="Exact Block / Street / Plot No. (optional)" value={location} onChange={(e) => setLocation(e.target.value)} className="w-full rounded-xl bg-stoneCream-50 border border-stoneCream-200 px-3.5 py-2.5 text-xs sm:text-sm" />
          <textarea rows={3} placeholder="Additional details (corner, park facing, possession, utility meters...)" value={description} onChange={(e) => setDescription(e.target.value)} className="w-full rounded-xl bg-stoneCream-50 border border-stoneCream-200 px-3.5 py-2.5 text-xs sm:text-sm" />

          <label className="flex flex-col items-center justify-center p-4 rounded-2xl border-2 border-dashed border-emeraldDeep-700/30 bg-stoneCream-50 cursor-pointer hover:bg-emeraldDeep-50">
            <Upload className="w-5 h-5 text-emeraldDeep-800 mb-1" />
            <span className="text-xs font-bold text-emeraldDeep-900">
              {uploading ? 'Compressing to WebP...' : `Upload Photos (${images.length} attached)`}
            </span>
            <input type="file" multiple accept="image/*" onChange={handleFiles} className="hidden" />
          </label>

          {err && <p className="text-xs text-red-600 font-semibold">{err}</p>}

          <button type="submit" disabled={submitting || uploading} className="w-full py-3 rounded-xl bg-emeraldDeep-800 hover:bg-emeraldDeep-900 text-white font-extrabold text-xs sm:text-sm">
            {submitting ? 'Submitting...' : 'Submit Property to Property Bank'}
          </button>
        </form>
      )}
    </div>
  );
}
