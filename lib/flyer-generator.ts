'use client';

import { Property } from './types';
import { formatPKRPrice } from './utils';

async function preloadImages(element: HTMLElement): Promise<void> {
  const images = Array.from(element.querySelectorAll('img'));
  await Promise.all(
    images.map((img) => {
      if (img.complete && img.naturalWidth > 0) return Promise.resolve();
      return new Promise<void>((resolve) => {
        img.onload = () => resolve();
        img.onerror = () => resolve();
        setTimeout(() => resolve(), 2500);
      });
    })
  );
}

export async function generateFlyerCanvas(element: HTMLElement): Promise<HTMLCanvasElement> {
  await preloadImages(element);
  const html2canvas = (await import('html2canvas')).default;

  return html2canvas(element, {
    scale: 2,
    useCORS: true,
    allowTaint: false,
    backgroundColor: '#ffffff',
    logging: false,
    width: 794,
    height: 1123,
    x: 0,
    y: 0,
    scrollX: 0,
    scrollY: 0,
    windowWidth: 794,
    windowHeight: 1123,
    onclone: (clonedDoc: Document, clonedEl: HTMLElement) => {
      clonedDoc.body.innerHTML = '';
      clonedDoc.body.style.margin = '0px';
      clonedDoc.body.style.padding = '0px';
      clonedDoc.body.style.backgroundColor = '#ffffff';
      clonedEl.style.position = 'absolute';
      clonedEl.style.left = '0px';
      clonedEl.style.top = '0px';
      clonedEl.style.margin = '0px';
      clonedEl.style.transform = 'none';
      clonedEl.style.width = '794px';
      clonedEl.style.height = '1123px';
      clonedEl.style.display = 'flex';
      clonedEl.style.flexDirection = 'column';
      clonedEl.style.justifyContent = 'space-between';
      clonedEl.style.visibility = 'visible';
      clonedDoc.body.appendChild(clonedEl);
    },
  });
}

export async function saveFlyerImage(element: HTMLElement, filename: string): Promise<void> {
  const canvas = await generateFlyerCanvas(element);
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (!blob) return reject(new Error('Canvas conversion failed'));
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = filename.endsWith('.png') ? filename : `${filename}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      resolve();
    }, 'image/png');
  });
}

export async function shareFlyerImage(
  element: HTMLElement,
  property: Property,
  shareUrl: string
): Promise<{ method: 'native' | 'download' }> {
  const canvas = await generateFlyerCanvas(element);
  return new Promise((resolve, reject) => {
    canvas.toBlob(async (blob) => {
      if (!blob) return reject(new Error('Canvas conversion failed'));
      const fileName = `${property.slug || property.id}-property-bank-flyer.png`;
      const file = new File([blob], fileName, { type: 'image/png' });

      if (typeof navigator !== 'undefined' && navigator.canShare && navigator.canShare({ files: [file] })) {
        try {
          await navigator.share({
            files: [file],
            title: property.title,
            text: `${property.title}\nDemand: PKR ${formatPKRPrice(property.price)}\n${property.location}\n${shareUrl}`,
          });
          resolve({ method: 'native' });
          return;
        } catch (err: any) {
          if (err.name === 'AbortError') {
            resolve({ method: 'native' });
            return;
          }
        }
      }

      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = fileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setTimeout(() => URL.revokeObjectURL(url), 1000);

      if (typeof navigator !== 'undefined' && navigator.share) {
        try {
          await navigator.share({
            title: property.title,
            text: `${property.title}\nHigh-Res A4 Flyer downloaded.\nDemand: PKR ${formatPKRPrice(property.price)}\n${property.location}, ${property.city}\n${shareUrl}`,
            url: shareUrl,
          });
          resolve({ method: 'native' });
          return;
        } catch (err: any) {
          if (err.name === 'AbortError') {
            resolve({ method: 'native' });
            return;
          }
        }
      }

      resolve({ method: 'download' });
    }, 'image/png');
  });
}

export async function saveMultiPageFlyerPdf(
  pageElements: HTMLElement[],
  filename: string
): Promise<void> {
  const { jsPDF } = await import('jspdf');
  const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const canvases = await Promise.all(pageElements.map((el) => generateFlyerCanvas(el)));

  canvases.forEach((canvas, i) => {
    const imgData = canvas.toDataURL('image/jpeg', 0.94);
    if (i > 0) pdf.addPage('a4', 'portrait');
    pdf.addImage(imgData, 'JPEG', 0, 0, 210, 297);
  });

  pdf.save(filename.endsWith('.pdf') ? filename : `${filename}.pdf`);
}

export async function shareMultiPageFlyerPdf(
  pageElements: HTMLElement[],
  property: Property,
  shareUrl: string
): Promise<{ method: 'native' | 'download' }> {
  const { jsPDF } = await import('jspdf');
  const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const canvases = await Promise.all(pageElements.map((el) => generateFlyerCanvas(el)));

  canvases.forEach((canvas, i) => {
    const imgData = canvas.toDataURL('image/jpeg', 0.94);
    if (i > 0) pdf.addPage('a4', 'portrait');
    pdf.addImage(imgData, 'JPEG', 0, 0, 210, 297);
  });

  const pdfBlob = pdf.output('blob');
  const fileName = `${property.slug || property.id}-brochure.pdf`;
  const file = new File([pdfBlob], fileName, { type: 'application/pdf', lastModified: Date.now() });

  if (typeof navigator !== 'undefined' && navigator.canShare && navigator.canShare({ files: [file] })) {
    try {
      await navigator.share({
        files: [file],
        title: `${property.title} — Property Bank Brochure`,
        text: `${property.title}\nDemand: PKR ${formatPKRPrice(property.price)}\n${shareUrl}`,
      });
      return { method: 'native' };
    } catch (err: any) {
      if (err.name === 'AbortError') return { method: 'native' };
    }
  }

  pdf.save(fileName);

  if (typeof navigator !== 'undefined' && navigator.share) {
    try {
      await navigator.share({
        title: `${property.title} — Property Bank Brochure`,
        text: `${property.title}\nOfficial PDF Brochure downloaded.\nDemand: PKR ${formatPKRPrice(property.price)}\n${property.location}, ${property.city}\n${shareUrl}`,
        url: shareUrl,
      });
      return { method: 'native' };
    } catch (err: any) {
      if (err.name === 'AbortError') return { method: 'native' };
    }
  }

  return { method: 'download' };
}
