import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BRAND_LOGO } from "@/components/layout/brand-wordmark";
import { ReferralForm } from "@/components/parrainage/referral-form";
import { siteConfig } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Parrainage de Noël",
  description: "Recommandez Pioud Energy à un proche : une prime de parrainage pouvant atteindre 300 € selon la zone et le dossier.",
  robots: { index: false, follow: false },
};
const steps = [
  ["Enregistrez le parrainage", "Vous inscrivez votre proche à sa demande et avec son accord, ou il s'inscrit lui-même avec votre nom."],
  ["Nous étudions le dossier", "Nous vérifions son projet de pompe à chaleur et confirmons le montant de la prime selon les conditions de l'offre."],
  ["Votre prime après les travaux", "La prime est versée au parrain une fois les travaux du proche terminés, sous réserve d'éligibilité."],
];

export default function ParrainagePage() {
  return (
    <div className="pac-theme bg-cream">
      <header className="border-b border-ink/10 bg-white">
        <div className="section-shell flex items-center justify-between gap-5 py-3">
          <Link href="/" aria-label="Pioud Energy – accueil"><Image src={BRAND_LOGO.horizontal.src} alt={BRAND_LOGO.alt} width={BRAND_LOGO.horizontal.width} height={BRAND_LOGO.horizontal.height} priority className="h-10 w-auto sm:h-12"/></Link>
          <Image src="/images/parrainage/pac-bonnet.png" alt="Pompe à chaleur avec son bonnet de Noël" width={260} height={260} className="h-16 w-16 object-contain sm:h-20 sm:w-20" priority/>
        </div>
      </header>
      <main>
        <section className="bg-forest pb-12 pt-9 text-white sm:pt-14 lg:pb-20">
          <div className="section-shell grid items-start gap-9 lg:grid-cols-[1fr_1.04fr] lg:gap-12">
            <div>
              <h1 className="font-display text-4xl leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl">Vous nous avez déjà fait confiance.</h1>
              <p className="mt-5 max-w-xl text-lg text-white/90">Faites profiter vos proches de notre accompagnement pour leur projet de pompe à chaleur.</p>
              <div className="mt-7 border-y border-white/15 py-6 text-center">
                <p className="text-lg font-semibold text-emerald-200">Votre prime de parrainage jusqu&apos;à</p>
                <p className="font-display text-[5rem] leading-none tracking-tight text-emerald-400 sm:text-[6rem]">300 €<sup className="align-super text-2xl">†</sup></p>
                <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-white/90">Selon la zone géographique et le dossier. Demande à enregistrer avant le <strong>31 janvier 2027</strong>.</p>
              </div>
              <div className="relative mt-8 hidden aspect-[16/10] sm:block overflow-hidden rounded-card">
                <Image src="/images/parrainage/noel-pac.jpg" alt="Une pompe à chaleur coiffée d'un bonnet de Noël devant une maison chaleureuse" fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover"/>
              </div>
            </div>
            <ReferralForm/>
          </div>
        </section>
        <section className="section-shell py-12 sm:py-16">
          <h2 className="text-4xl text-forest sm:text-5xl">Comment ça marche ?</h2>
          <div className="mt-7 grid gap-5 md:grid-cols-3">
            {steps.map(([title, description], i) => <article key={title} className="card-surface p-6"><span className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-100 font-semibold text-emerald-700">{i+1}</span><h3 className="mt-4 text-2xl">{title}</h3><p className="mt-2 text-ink-muted">{description}</p></article>)}
          </div>
          <p className="mt-8 max-w-4xl text-sm leading-relaxed text-ink-muted">† Prime de parrainage pouvant atteindre 300 €, variable selon la zone géographique, les caractéristiques du dossier, l&apos;éligibilité et la réalisation des travaux du proche. Le montant exact sera confirmé après étude. La prime de 300 € n&apos;est pas garantie. Enregistrement de la demande avant le 31 janvier 2027.</p>
        </section>
      </main>
      <footer className="border-t border-ink/10 bg-white py-7">
        <div className="section-shell flex flex-col items-center gap-3 text-center text-sm text-ink-muted">
          <div><p className="font-semibold text-forest">PIOUD ENERGY SAS · SIREN 927 628 446</p><p>{siteConfig.address}</p><p><a className="underline" href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a></p></div>
          <div className="flex flex-wrap justify-center gap-x-4 gap-y-2"><Link className="underline" href="/mentions-legales">Mentions légales</Link><Link className="underline" href="/politique-confidentialite">Politique de confidentialité</Link><Link className="underline" href="/cgu">CGU</Link></div>
        </div>
      </footer>
    </div>
  );
}
