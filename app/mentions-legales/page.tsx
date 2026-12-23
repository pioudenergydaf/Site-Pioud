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
          <section aria-labelledby="mediation" className="space-y-2 border-t border-ink/10 pt-5">
            <h2 id="mediation" className="text-xl font-semibold text-ink">Médiation de la consommation</h2>
            <p>En cas de litige de consommation non résolu après une réclamation écrite préalable à Pioud Energy, le consommateur peut saisir gratuitement le médiateur désigné par Pioud Energy :</p>
            <p><strong>Centre de Médiation de la Consommation des Conciliateurs de Justice (CM2C)</strong><br/>49 rue de Ponthieu, 75008 Paris<br/>Téléphone : <a className="underline" href="tel:+33189470014">01 89 47 00 14</a><br/>Site : <a className="underline" href="https://www.cm2c.net" target="_blank" rel="noreferrer">www.cm2c.net</a><br/>Saisine en ligne ou par courrier : <a className="underline" href="https://www.cm2c.net/comment-nous-saisir.php" target="_blank" rel="noreferrer">modalités de saisine de CM2C</a>.</p>
          </section>
          <p>
            <strong>Propriété intellectuelle :</strong> l&apos;ensemble des contenus du site
            est protégé par le droit de la propriété intellectuelle.
          </p>
        </div>
      </div>
    </section>
  );
}
