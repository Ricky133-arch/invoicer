'use client';

export default function PrintInvoiceButton() {
  return (
    <button type="button" className="btn noprint" onClick={() => window.print()}>
      Print / Save as PDF
    </button>
  );
}