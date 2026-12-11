"use client";

/** Bouton de soumission qui demande une confirmation avant une action irréversible. */
export function ConfirmButton({ children, message }: { children: React.ReactNode; message: string }) {
  return (
    <button
      className="adm-btn adm-btn--danger"
      onClick={(event) => {
        if (!window.confirm(message)) event.preventDefault();
      }}
    >
      {children}
    </button>
  );
}
