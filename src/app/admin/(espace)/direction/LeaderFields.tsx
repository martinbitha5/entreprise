import { CheckField, ImageField, TextArea, TextField } from "@/components/admin/form";
import { Card } from "@/components/admin/ui";

export function LeaderFields() {
  return (
    <div className="adm-split">
      <Card>
        <TextField name="name" label="Nom" required maxLength={120} />
        <TextField name="role" label="Fonction" required maxLength={160} placeholder="Directrice financière" />
        <TextArea name="bio" label="Biographie" rows={12} hint="Laissez une ligne vide entre deux paragraphes." />
        <TextArea
          name="social"
          label="Réseaux sociaux"
          rows={4}
          hint="Un compte par ligne : le réseau puis le lien. Exemple : instagram https://www.instagram.com/compte/. Réseaux possibles : linkedin, facebook, threads, instagram, x, tiktok."
        />
      </Card>
      <div style={{ display: "grid", gap: 20 }}>
        <Card title="Publication">
          <CheckField name="published" label="Affiché sur le site" />
          <TextField
            name="position"
            label="Ordre d’affichage"
            type="number"
            maxLength={4}
            hint="0 en premier. La première personne est aussi présentée sur « Qui sommes-nous »."
          />
          <TextField name="slug" label="Adresse de la page" maxLength={80} pattern="[a-z0-9]+(-[a-z0-9]+)*" hint="Vide : créée à partir du nom." />
        </Card>
        <Card title="Photo">
          <ImageField name="photo" label="Portrait" />
          <TextField name="photo_alt" label="Description de la photo" maxLength={200} />
        </Card>
      </div>
    </div>
  );
}
