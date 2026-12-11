"use client";

import { createContext, useActionState, useContext } from "react";
import { useFormStatus } from "react-dom";

/** État renvoyé par une action de formulaire du backoffice. */
export type FormResult = { error?: string; values?: Record<string, string> };
export type FormAction = (state: FormResult, formData: FormData) => Promise<FormResult>;

type Ctx = { values: Record<string, string> };
const FormValues = createContext<Ctx>({ values: {} });

/**
 * Formulaire relié à une action serveur. En cas d'erreur, l'action renvoie
 * les valeurs saisies, qui sont réaffichées : rien n'est perdu.
 */
export function AdminForm({
  action,
  initial,
  children,
}: {
  action: FormAction;
  initial: Record<string, string>;
  children: React.ReactNode;
  /** Le formulaire contient un champ fichier (React envoie alors les données en multipart). */
  upload?: boolean;
}) {
  const [state, formAction] = useActionState(action, {});
  // Après une erreur, on réaffiche exactement ce qui avait été saisi (case décochée comprise).
  const values = state.values ?? initial;

  return (
    <FormValues.Provider value={{ values }}>
      <form action={formAction} className="adm-form adm-form--wide">
        {state.error && (
          <p className="adm-alert adm-alert--error" role="alert">
            {state.error}
          </p>
        )}
        {children}
      </form>
    </FormValues.Provider>
  );
}

function useValue(name: string) {
  return useContext(FormValues).values[name] ?? "";
}

type Common = { name: string; label: string; hint?: string; required?: boolean };

export function TextField({
  type = "text",
  maxLength = 200,
  pattern,
  placeholder,
  ...p
}: Common & { type?: string; maxLength?: number; pattern?: string; placeholder?: string }) {
  const value = useValue(p.name);
  return (
    <label className="adm-field">
      <span>{p.label}</span>
      <input
        type={type}
        name={p.name}
        defaultValue={value}
        required={p.required}
        maxLength={maxLength}
        pattern={pattern}
        placeholder={placeholder}
        key={value}
      />
      {p.hint && <small>{p.hint}</small>}
    </label>
  );
}

export function TextArea({ rows = 6, maxLength = 20000, ...p }: Common & { rows?: number; maxLength?: number }) {
  const value = useValue(p.name);
  return (
    <label className="adm-field">
      <span>{p.label}</span>
      <textarea name={p.name} defaultValue={value} required={p.required} rows={rows} maxLength={maxLength} key={value} />
      {p.hint && <small>{p.hint}</small>}
    </label>
  );
}

export function SelectField({ options, ...p }: Common & { options: { value: string; label: string }[] }) {
  const value = useValue(p.name);
  return (
    <label className="adm-field">
      <span>{p.label}</span>
      <select name={p.name} defaultValue={value} required={p.required} key={value}>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      {p.hint && <small>{p.hint}</small>}
    </label>
  );
}

export function CheckField({ name, label, hint }: { name: string; label: string; hint?: string }) {
  const value = useValue(name);
  return (
    <label className="adm-check">
      <input type="checkbox" name={name} defaultChecked={value === "on"} key={value} />
      <span>
        {label}
        {hint && <small>{hint}</small>}
      </span>
    </label>
  );
}

/** Image : chemin existant (ex. /images/xxx.jpg) ou nouveau fichier envoyé. */
export function ImageField({ name, label }: { name: string; label: string }) {
  const value = useValue(name);
  return (
    <div className="adm-field">
      <span>{label}</span>
      {value && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={value} alt="" className="adm-thumb" />
      )}
      <input type="text" name={name} defaultValue={value} key={value} maxLength={500} placeholder="/images/…" />
      <input type="file" name={`${name}_file`} accept="image/jpeg,image/png,image/webp,image/avif" />
      <small>Choisissez un fichier (JPEG, PNG, WebP, 5 Mo maximum) ou gardez le chemin actuel.</small>
    </div>
  );
}

export function SubmitButton({ children }: { children: React.ReactNode }) {
  const { pending } = useFormStatus();
  return (
    <button className="adm-btn adm-btn--primary" disabled={pending}>
      {pending ? "Enregistrement…" : children}
    </button>
  );
}
