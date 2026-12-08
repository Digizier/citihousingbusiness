import { Inquiry, SiteSettings } from './types';
import { BUSINESS_IDENTITY } from './constants';
import { formatPKRPrice } from './utils';

function escapeHtml(value: unknown): string {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function generateInvoiceHtml(inquiry: Inquiry, settings: SiteSettings | null): string {
  const d = inquiry.listing_data || {};
  const isSubmission =
    inquiry.type === 'Listing Submission' ||
    Boolean(inquiry.listing_data) ||
    Boolean(inquiry.message?.startsWith('[PROPERTY SUBMISSION]'));

  const siteName = escapeHtml(settings?.site_name || BUSINESS_IDENTITY.brandName);
  const phones = escapeHtml(settings?.phones || BUSINESS_IDENTITY.phoneDisplay);
  const whatsapp = escapeHtml(settings?.whatsapp || BUSINESS_IDENTITY.whatsappNumber);
  const address = escapeHtml(settings?.address || BUSINESS_IDENTITY.address);
  const email = escapeHtml(settings?.email || BUSINESS_IDENTITY.email);

  const invoiceNo = escapeHtml(`PB-INQ-${inquiry.id.replace(/[^0-9]/g, '').slice(-6) || Date.now().toString().slice(-6)}`);
  const dateFormatted = escapeHtml(
    inquiry.created_at
      ? new Date(inquiry.created_at).toLocaleString('en-PK', { dateStyle: 'full', timeStyle: 'short' })
      : new Date().toLocaleString('en-PK', { dateStyle: 'full', timeStyle: 'short' })
  );

  const propertyTitle = escapeHtml(
    d.title ||
      inquiry.property_title?.replace(/^Client Listing:\s*/, '') ||
      'Property Bank Consultation Lead'
  );
  const demandPrice = escapeHtml(
    d.price ? `PKR ${formatPKRPrice(d.price)}` : inquiry.budget || 'Confirm Live Rate'
  );
  const areaSize = escapeHtml(
    d.area_size
      ? `${d.area_size} ${d.area_unit || 'Marla'}`
      : inquiry.preferred_size || 'Flexible'
  );
  const purposeText = d.purpose === 'rent' ? 'For Rent (To Let)' : 'For Sale (Buy)';
  const locationText = escapeHtml(
    d.location
      ? `${d.location}${d.city ? `, ${d.city}` : ''}`
      : inquiry.preferred_block || 'Citi Housing Samundri Road, Faisalabad'
  );

  const cleanAmenities = Array.isArray(d.features)
    ? d.features.filter((f) => typeof f === 'string' && !f.startsWith('__'))
    : [];
  const featuresList = escapeHtml(
    cleanAmenities.length > 0 ? cleanAmenities.join(' • ') : 'Standard Society Utilities & Security'
  );

  const safeDisclaimer = escapeHtml(BUSINESS_IDENTITY.disclaimer);
  const safeStatus = escapeHtml(inquiry.status || 'NEW LEAD');
  const safeName = escapeHtml(inquiry.name || 'Client');
  const safePhone = escapeHtml(inquiry.phone || '');
  const safeType = escapeHtml(inquiry.type || (isSubmission ? 'Property Submission' : 'Direct Inquiry'));
  const safePayMethod = escapeHtml(inquiry.payment_method || '');
  const safeCrmStage = escapeHtml(inquiry.crm_stage || inquiry.status || 'New');
  const safeFollowUp = escapeHtml(inquiry.follow_up_date || 'Schedule at Desk');
  const safeListingType = escapeHtml(d.type || 'Plot / Property');
  const safeMessage = escapeHtml(inquiry.message || '');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Property Bank Slip - ${invoiceNo}</title>
  <style>
    @page { size: A4 portrait; margin: 12mm 15mm; }
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
      background: #ffffff !important;
      color: #0f172a !important;
      font-size: 13px;
      line-height: 1.5;
      padding: 24px;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
    }
    .invoice-container {
      max-width: 800px;
      margin: 0 auto;
      background: #ffffff;
      border: 1px solid #e2e8f0;
      border-radius: 12px;
      padding: 32px;
    }
    @media print {
      body { padding: 0; background: #ffffff !important; }
      .invoice-container { border: none !important; padding: 0 !important; max-width: 100% !important; }
      .no-print { display: none !important; }
    }
    .header-bar {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      border-bottom: 2px solid #0B3B2E;
      padding-bottom: 18px;
      margin-bottom: 22px;
    }
    .brand-title { font-size: 20px; font-weight: 900; color: #0B3B2E; text-transform: uppercase; }
    .brand-sub { font-size: 12px; font-weight: 700; color: #B58938; margin-top: 2px; }
    .brand-meta { font-size: 11px; color: #475569; margin-top: 6px; max-width: 390px; }
    .invoice-badge-box { text-align: right; }
    .invoice-badge {
      display: inline-block; background: #FBF7EE; color: #775520; border: 1px solid #E9D2A0;
      padding: 4px 12px; border-radius: 9999px; font-size: 11px; font-weight: 800; text-transform: uppercase; margin-bottom: 6px;
    }
    .invoice-title { font-size: 18px; font-weight: 900; color: #0f172a; }
    .invoice-ref { font-family: monospace; font-size: 12px; color: #64748b; font-weight: 700; margin-top: 2px; }
    .invoice-date { font-size: 11px; color: #64748b; margin-top: 4px; }
    .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; margin-bottom: 20px; }
    .card { background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 8px; padding: 14px; }
    .card-title { font-size: 11px; font-weight: 800; color: #0B3B2E; text-transform: uppercase; border-bottom: 1px solid #e2e8f0; padding-bottom: 6px; margin-bottom: 8px; }
    .field-row { display: flex; justify-content: space-between; margin-bottom: 5px; font-size: 12px; gap: 8px; }
    .field-label { color: #64748b; font-weight: 600; }
    .field-value { font-weight: 700; color: #0f172a; text-align: right; }
    .table-container { margin-bottom: 20px; border: 1px solid #e2e8f0; border-radius: 8px; overflow: hidden; }
    table { width: 100%; border-collapse: collapse; text-align: left; }
    th { background: #0B3B2E; color: #ffffff; padding: 10px 14px; font-size: 11px; font-weight: 800; text-transform: uppercase; }
    td { padding: 10px 14px; border-bottom: 1px solid #e2e8f0; font-size: 12px; }
    tr:nth-child(even) td { background: #f8fafc; }
    .notes-box { background: #FBF7EE; border: 1px solid #E9D2A0; border-radius: 8px; padding: 14px; margin-bottom: 20px; }
    .notes-title { font-size: 11px; font-weight: 800; color: #775520; text-transform: uppercase; margin-bottom: 4px; }
    .notes-content { font-size: 12px; color: #0f172a; }
    .footer-bar { border-top: 1px solid #e2e8f0; padding-top: 16px; display: flex; justify-content: space-between; align-items: flex-end; font-size: 11px; color: #64748b; }
    .stamp-box { width: 180px; height: 68px; border: 2px dashed #cbd5e1; border-radius: 6px; display: flex; align-items: center; justify-content: center; text-align: center; font-size: 10px; font-weight: 700; color: #94a3b8; text-transform: uppercase; }
    .print-button { background: #0B3B2E; color: white; border: none; padding: 10px 20px; border-radius: 8px; font-weight: bold; cursor: pointer; font-size: 13px; }
  </style>
</head>
<body>
  <div class="no-print" style="max-width: 800px; margin: 0 auto 16px auto; display: flex; justify-content: space-between; align-items: center;">
    <button onclick="window.print()" class="print-button">Print / Save Clean PDF</button>
    <span style="font-size: 12px; color: #64748b;">Clean White Print Document — Property Bank Real Estate</span>
  </div>
  <div class="invoice-container" id="printable-invoice">
    <div class="header-bar">
      <div>
        <div class="brand-title">${siteName}</div>
        <div class="brand-sub">${safeDisclaimer}</div>
        <div class="brand-meta">
          <strong>Office:</strong> ${address}<br />
          <strong>Call / WhatsApp:</strong> ${phones} (${whatsapp})<br />
          <strong>Web:</strong> citihousingbusiness.com | <strong>Email:</strong> ${email}
        </div>
      </div>
      <div class="invoice-badge-box">
        <span class="invoice-badge">${safeStatus}</span>
        <div class="invoice-title">Client Consultation Slip</div>
        <div class="invoice-ref">Ref: ${invoiceNo}</div>
        <div class="invoice-date">${dateFormatted}</div>
      </div>
    </div>
    <div class="grid-2">
      <div class="card">
        <div class="card-title">Client Profile</div>
        <div class="field-row"><span class="field-label">Name:</span><span class="field-value">${safeName}</span></div>
        <div class="field-row"><span class="field-label">Phone:</span><span class="field-value">${safePhone}</span></div>
        <div class="field-row"><span class="field-label">Classification:</span><span class="field-value">${safeType}</span></div>
        ${safePayMethod ? `<div class="field-row"><span class="field-label">Payment Method:</span><span class="field-value">${safePayMethod}</span></div>` : ''}
      </div>
      <div class="card">
        <div class="card-title">Property Bank Desk</div>
        <div class="field-row"><span class="field-label">Principal Advisor:</span><span class="field-value">Asif Sadiq</span></div>
        <div class="field-row"><span class="field-label">CRM Stage:</span><span class="field-value">${safeCrmStage}</span></div>
        <div class="field-row"><span class="field-label">Follow-up Date:</span><span class="field-value">${safeFollowUp}</span></div>
        ${inquiry.payment_amount ? `<div class="field-row"><span class="field-label">Token / Amount:</span><span class="field-value">PKR ${escapeHtml(formatPKRPrice(inquiry.payment_amount))}</span></div>` : ''}
      </div>
    </div>
    <div class="table-container">
      <table>
        <thead><tr><th>Field</th><th>Specification</th></tr></thead>
        <tbody>
          <tr><td style="font-weight:700;width:34%;">Subject / Listing</td><td><strong>${propertyTitle}</strong></td></tr>
          <tr><td style="font-weight:700;">Purpose & Type</td><td>${purposeText} — ${safeListingType}</td></tr>
          <tr><td style="font-weight:700;">Asking / Budget</td><td style="font-weight:900;color:#0B3B2E;">${demandPrice}</td></tr>
          <tr><td style="font-weight:700;">Size</td><td>${areaSize}</td></tr>
          <tr><td style="font-weight:700;">Location / Block</td><td>${locationText}</td></tr>
          <tr><td style="font-weight:700;">Features</td><td>${featuresList}</td></tr>
        </tbody>
      </table>
    </div>
    ${safeMessage ? `<div class="notes-box"><div class="notes-title">Client Requirements / Notes</div><div class="notes-content">${safeMessage}</div></div>` : ''}
    <div class="footer-bar">
      <div>
        <div style="font-weight:700;color:#0f172a;">Property Bank Real Estate — Independent Consultancy</div>
        <div>citihousingbusiness.com • Confirm live rates & allotment records at society office before payment.</div>
      </div>
      <div class="stamp-box">Authorized Signature<br />& Office Stamp</div>
    </div>
  </div>
</body>
</html>`;
}

export function downloadInquiryInvoice(inquiry: Inquiry, settings: SiteSettings | null): void {
  const html = generateInvoiceHtml(inquiry, settings);
  try {
    const win = window.open('', '_blank', 'width=900,height=800');
    if (win) {
      win.opener = null;
      win.document.open();
      win.document.write(html);
      win.document.close();
      win.focus();
      return;
    }
  } catch {}

  const iframe = document.createElement('iframe');
  iframe.style.cssText = 'position:fixed;right:0;bottom:0;width:0;height:0;border:0;';
  document.body.appendChild(iframe);
  const doc = iframe.contentWindow?.document || iframe.contentDocument;
  if (doc) {
    doc.open();
    doc.write(html);
    doc.close();
    setTimeout(() => {
      iframe.contentWindow?.focus();
      iframe.contentWindow?.print();
      setTimeout(() => {
        if (document.body.contains(iframe)) document.body.removeChild(iframe);
      }, 60000);
    }, 400);
  }
}
