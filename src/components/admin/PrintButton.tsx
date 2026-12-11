"use client";

export function PrintButton() {
  return (
    <button type="button" className="adm-btn" onClick={() => window.print()}>
      Imprimer ou PDF
    </button>
  );
}
