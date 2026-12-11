import { SelectField, TextArea, TextField } from "@/components/admin/form";
import { Card } from "@/components/admin/ui";
import { DIVISIONS } from "@/lib/admin/labels";

export const SALES_DIVISIONS = (["tech", "travel", "trading"] as const).map((value) => ({
  value,
  label: DIVISIONS[value].label,
}));

export function ClientFields() {
  return (
    <div className="adm-split">
      <Card>
        <TextField name="name" label="Nom du client" required maxLength={200} hint="Entreprise, administration ou particulier." />
        <div className="adm-grid-2">
          <TextField name="contact_name" label="Personne à contacter" maxLength={160} />
          <TextField name="email" label="E-mail" type="email" maxLength={254} />
          <TextField name="phone" label="Téléphone" type="tel" maxLength={40} />
          <TextField name="tax_id" label="Identifiants (RCCM, NIF…)" maxLength={120} />
        </div>
        <TextArea name="address" label="Adresse" rows={3} maxLength={600} hint="Reprise telle quelle sur les devis et les factures." />
      </Card>
      <Card title="Suivi">
        <SelectField name="division" label="Pôle" options={SALES_DIVISIONS} />
        <TextArea name="notes" label="Notes internes" rows={6} maxLength={5000} />
      </Card>
    </div>
  );
}
