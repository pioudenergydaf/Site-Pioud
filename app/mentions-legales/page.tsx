import type { Metadata } from "next";
import { siteConfig } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Mentions légales",
  description: "Mentions légales du site PIOUD ENERGY.",
};

export default function MentionsLegalesPage() {
  return (
    <section className="section-shell pt-32">
      <div className="card-surface max-w-4xl space-y-6 p-8">
        <h1 className="text-3xl font-bold text-ink">Mentions légales</h1>
        <div className="space-y-4 text-ink-muted">
          <p>
            Les présentes mentions légales sont établies conformément aux exigences
            françaises applicables aux éditeurs de services en ligne.
          </p>

          <p>
            <strong>Raison sociale :</strong> PIOUD ENERGY
          </p>
          <p>
            <strong>Forme juridique :</strong> SAS (Société par Actions Simplifiée)
          </p>
          <p>
            <strong>SIREN :</strong> 927 628 446
          </p>
          <p>
            <strong>SIRET siège :</strong> 927 628 446 00027
          </p>
          <p><strong>Immatriculation :</strong> 927 628 446 RCS Nanterre</p>
          <p>
            <strong>Code APE :</strong> 43.22B
          </p>
          <p>
            <strong>Adresse du siège :</strong> {siteConfig.address}
          </p>
          <p>
            <strong>Directeur de publication :</strong> Filip Chrétien
          </p>
          <p>
            <strong>Contact :</strong> {siteConfig.email} · Parrainage : <a className="underline" href="tel:+33757942718">07 57 94 27 18</a>
          </p>
          <p>
            <strong>Numéro de TVA intracommunautaire :</strong> FR67927628446
          </p>
          <p>
            <strong>Capital social :</strong> 10 000 €
          </p>
          <p>
            <strong>Hébergeur :</strong> Vercel Inc., 440 N Barranca Ave #4133,
            Covina, CA 91723, USA. Contact juridique publié par Vercel : +1 559 288 7060 (DMCA).
          </p>
          <p>
            <strong>Propriété intellectuelle :</strong> l&apos;ensemble des contenus du site
            est protégé par le droit de la propriété intellectuelle.
          </p>
        </div>
      </div>
    </section>
  );
}
