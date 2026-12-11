import { CheckField, ImageField, SelectField, TextArea, TextField } from "@/components/admin/form";
import { Card } from "@/components/admin/ui";
import { ARTICLE_CATEGORIES } from "@/lib/admin/labels";

export function ArticleFields() {
  return (
    <div className="adm-split">
      <Card>
        <TextField name="title" label="Titre" required maxLength={200} />
        <TextArea name="excerpt" label="Chapô" rows={2} maxLength={400} hint="Une ou deux phrases, affichées sous le titre et dans la liste." />
        <TextArea
          name="body"
          label="Texte"
          rows={16}
          required
          hint="Laissez une ligne vide entre deux paragraphes. Le premier paragraphe est mis en avant."
        />
      </Card>
      <div style={{ display: "grid", gap: 20 }}>
        <Card title="Publication">
          <CheckField name="published" label="Publié sur le site" hint="Décoché, l’article reste en brouillon." />
          <TextField name="published_on" label="Date" type="date" required />
          <SelectField
            name="category"
            label="Catégorie"
            options={Object.entries(ARTICLE_CATEGORIES).map(([value, label]) => ({ value, label }))}
          />
          <TextField
            name="slug"
            label="Adresse de la page"
            maxLength={80}
            pattern="[a-z0-9]+(-[a-z0-9]+)*"
            hint="Vide : créée à partir du titre. À ne plus changer une fois l’article publié."
          />
        </Card>
        <Card title="Image">
          <ImageField name="image" label="Image principale" />
          <TextField name="image_alt" label="Description de l’image" maxLength={200} hint="Pour les lecteurs d’écran." />
        </Card>
      </div>
    </div>
  );
}
