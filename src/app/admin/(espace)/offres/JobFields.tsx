import { CheckField, SelectField, TextArea, TextField } from "@/components/admin/form";
import { Card } from "@/components/admin/ui";
import { DIVISIONS } from "@/lib/admin/labels";

export function JobFields() {
  return (
    <div className="adm-split">
      <Card>
        <TextField name="title" label="Intitulé du poste" required maxLength={160} />
        <TextArea name="summary" label="Résumé" rows={2} maxLength={400} hint="Une phrase, affichée dans la liste des offres." />
        <TextArea
          name="description"
          label="Description"
          rows={14}
          hint="Missions, profil recherché, conditions. Laissez une ligne vide entre deux paragraphes."
        />
      </Card>
      <div style={{ display: "grid", gap: 20 }}>
        <Card title="Publication">
          <CheckField name="published" label="Publiée sur le site" hint="Décochée, l’offre n’apparaît plus sur la page Carrières." />
          <TextField
            name="slug"
            label="Adresse de la page"
            maxLength={80}
            pattern="[a-z0-9]+(-[a-z0-9]+)*"
            hint="Vide : créée à partir de l’intitulé."
          />
        </Card>
        <Card title="Détails">
          <SelectField
            name="division"
            label="Pôle"
            options={Object.entries(DIVISIONS).map(([value, d]) => ({ value, label: d.label }))}
          />
          <TextField name="team" label="Équipe" maxLength={120} placeholder="Ingénierie" />
          <TextField name="location" label="Lieu" maxLength={120} placeholder="Kinshasa" />
          <TextField name="contract" label="Contrat" maxLength={80} placeholder="CDI, stage, freelance…" />
        </Card>
      </div>
    </div>
  );
}
