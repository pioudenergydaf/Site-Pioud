"use client";
import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { CheckCircle2, Mail, MessageCircle, UserRound, UsersRound } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa6";
import { TurnstileWidget } from "@/components/contact/turnstile-widget";
import { HEATINGS, PARRAINAGE_CONSENT, type ReferralRole } from "@/lib/parrainage";
const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;
type State = { status: "idle" | "sending" | "success" | "error"; message: string; code?: string };

export function ReferralForm() {
  const [role, setRole] = useState<ReferralRole>("parrain");
  const [state, setState] = useState<State>({ status: "idle", message: "" });
  const [widgetKey, setWidgetKey] = useState(0);
  const sending = state.status === "sending";
  const [sharedCode, setSharedCode] = useState("");

  // Lien envoyé par le parrain : parcours filleul et code déjà remplis.
  useEffect(() => {
    const code = (new URLSearchParams(window.location.search).get("code") || "").toUpperCase();
    if (/^PIOUD-[2-9A-HJKMNP-Z]{6}$/.test(code)) {
      setSharedCode(code);
      setRole("filleul");
      setWidgetKey(value => value + 1);
    }
  }, []);

  // Ouvre WhatsApp, Messages ou la messagerie avec le texte et le lien déjà écrits.
  function shareLinks(code: string) {
    const url = `https://pioudenergy.fr/parrainage?code=${code}`;
    const message = `Je te parraine chez Pioud Energy. Mon code : ${code}. Fais ta demande ici : ${url}`;
    const body = encodeURIComponent(message);
    return [
      { label: "WhatsApp", href: `https://wa.me/?text=${body}`, Icon: FaWhatsapp, color: "bg-[#25D366]" },
      { label: "SMS", href: `sms:?&body=${body}`, Icon: MessageCircle, color: "bg-[#34C759]" },
      { label: "E-mail", href: `mailto:?subject=${encodeURIComponent("Mon parrainage Pioud Energy")}&body=${body}`, Icon: Mail, color: "bg-[#007AFF]" },
    ];
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setState({ status: "sending", message: "Envoi de la demande en cours…" });
    try {
      const response = await fetch("/api/parrainage", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, role, consent: data.consent === "accepted" }),
      });
      const result = await response.json() as { success?: boolean; message?: string; code?: string };
      if (!response.ok || !result.success) throw new Error(result.message || "Envoi impossible. Veuillez réessayer.");
      setState({ status: "success", message: result.message || "Votre demande a bien été enregistrée.", code: result.code });
      form.reset();
    } catch (error) {
      setState({ status: "error", message: error instanceof Error ? error.message : "Envoi impossible. Veuillez réessayer." });
    } finally {
      setWidgetKey(value => value + 1);
    }
  }

  return (
    <section id="parrainage-form" className="card-surface scroll-mt-24 p-5 text-ink shadow-xl sm:p-8" aria-labelledby="referral-heading">
      <h2 id="referral-heading" className="text-3xl leading-tight sm:text-4xl">Enregistrer un parrainage</h2>
      <p className="mt-2 text-base text-ink-muted">Choisissez votre situation.</p>
      <div className="mt-6 grid grid-cols-2 gap-3" role="group" aria-label="Type de parrainage">
        {([{ value: "parrain", label: "Je parraine un proche", Icon: UsersRound }, { value: "filleul", label: "Je suis parrainé(e)", Icon: UserRound }] as const).map(({ value, label, Icon }) => (
          <button key={value} type="button" disabled={sending} aria-pressed={role === value} onClick={() => { setRole(value); setState({ status: "idle", message: "" }); setWidgetKey(v => v + 1); }} className={`min-h-[82px] rounded-xl border-2 p-3 text-left text-sm font-semibold leading-snug transition focus-visible:ring-2 focus-visible:ring-emerald-500 sm:text-base ${role === value ? "border-emerald-700 bg-emerald-50 text-forest" : "border-ink/10 bg-white text-ink-muted hover:border-emerald-400"}`}>
            <Icon className="mb-2 h-5 w-5" aria-hidden="true" />{label}
          </button>
        ))}
      </div>
      {state.status === "success" ? (
        <div className="mt-7 rounded-xl border border-emerald-200 bg-emerald-50 p-5" role="status">
          <CheckCircle2 className="mb-3 h-8 w-8 text-emerald-700" aria-hidden="true"/>
          <h3 className="text-2xl">Merci pour votre confiance !</h3>
          <p className="mt-2 text-ink-muted">{state.message}</p>
          {state.code && <div className="mt-4 rounded-xl border-2 border-dashed border-emerald-700 bg-white p-4 text-center">
            <p className="text-sm text-ink-muted">Votre code parrainage</p>
            <p className="mt-1 select-all text-2xl font-bold tracking-widest text-forest">{state.code}</p>
            <p className="mt-2 text-sm text-ink-muted">{role === "parrain" ? "Envoyez le lien à votre proche : le code sera déjà rempli." : "Notez-le et communiquez-le à Sarah lors de votre échange."}</p>
            {role === "parrain" && <div className="mt-3 grid grid-cols-3 gap-2">
              {shareLinks(state.code).map(({ label, href, Icon, color }) => (
                <a key={label} href={href} target={label === "WhatsApp" ? "_blank" : undefined} rel="noopener noreferrer" className={`flex flex-col items-center gap-1 rounded-xl px-0.5 py-3 text-xs font-semibold text-white transition hover:brightness-95 ${color}`}>
                  <Icon className="h-6 w-6" aria-hidden="true" />{label}
                </a>
              ))}
            </div>}
          </div>}
          <p className="mt-2 text-sm text-ink-muted">Le montant de la prime sera confirmé après étude du dossier.</p>
          <button type="button" onClick={() => setState({ status: "idle", message: "" })} className="btn-secondary mt-4">Enregistrer un autre parrainage</button>
        </div>
      ) : (
        <form key={role} onSubmit={submit} className="mt-6 space-y-5">
          <fieldset disabled={sending} className="space-y-5">
          <fieldset className="space-y-3">
            <legend className="text-lg font-semibold">{role === "parrain" ? "Vos coordonnées (parrain)" : "Votre parrain"}</legend>
            <label className="block text-sm font-medium text-ink-muted">Nom et prénom du parrain *
              <input name="sponsorName" autoComplete={role === "parrain" ? "name" : undefined} required minLength={2} maxLength={120} className="pac-input mt-1" placeholder="Nom et prénom"/>
            </label>
            {role === "parrain" && <label className="block text-sm font-medium text-ink-muted">Votre téléphone *
              <input name="sponsorPhone" type="tel" autoComplete="tel" required maxLength={30} className="pac-input mt-1" placeholder="06 00 00 00 00"/>
            </label>}
          </fieldset>
          <fieldset className="space-y-3 border-t border-ink/10 pt-5">
            <legend className="text-lg font-semibold">{role === "parrain" ? "Coordonnées de votre proche" : "Vos coordonnées (filleul)"}</legend>
            <label className="block text-sm font-medium text-ink-muted">Nom et prénom *
              <input name="candidateName" autoComplete={role === "filleul" ? "name" : undefined} required minLength={2} maxLength={120} className="pac-input mt-1" placeholder="Nom et prénom"/>
            </label>
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="block text-sm font-medium text-ink-muted">Téléphone *
                <input name="candidatePhone" type="tel" autoComplete={role === "filleul" ? "tel" : undefined} required maxLength={30} className="pac-input mt-1" placeholder="06 00 00 00 00"/>
              </label>
              <label className="block text-sm font-medium text-ink-muted">E-mail (facultatif)
                <input name="candidateEmail" type="email" autoComplete={role === "filleul" ? "email" : undefined} maxLength={254} className="pac-input mt-1" placeholder="nom@exemple.fr"/>
              </label>
              <label className="block text-sm font-medium text-ink-muted">Code postal du logement *
                <input name="postalCode" inputMode="numeric" pattern="[0-9]{5}" maxLength={5} required className="pac-input mt-1" placeholder="75000"/>
              </label>
              <label className="block text-sm font-medium text-ink-muted">Chauffage actuel
                <select name="heating" className="pac-input mt-1" defaultValue=""><option value="">Sélectionner</option>{HEATINGS.map(value => <option key={value}>{value}</option>)}</select>
              </label>
            </div>
          </fieldset>
          {role === "filleul" && <label className="block text-sm font-medium text-ink-muted">Code parrainage (facultatif)
            <input name="referralCode" key={sharedCode} defaultValue={sharedCode} maxLength={12} autoCapitalize="characters" autoComplete="off" className="pac-input mt-1 uppercase" placeholder="PIOUD-XXXXXX"/>
          </label>}
          {role === "parrain" && <p className="text-sm text-ink-muted">Inscrivez votre proche uniquement à sa demande. Invitez-le à confirmer lui-même sa demande sur cette page avant tout rappel. Vous pouvez aussi lui transmettre les coordonnées de Sarah.</p>}
          <label className="flex items-start gap-3 rounded-xl bg-cream-soft p-3 text-sm text-ink-muted">
            <input name="consent" value="accepted" type="checkbox" required className="mt-1 h-5 w-5 shrink-0 accent-emerald-700"/>
            <span>{PARRAINAGE_CONSENT[role]}</span>
          </label>
          <p className="text-xs leading-relaxed text-ink-muted">* Champs nécessaires pour enregistrer et traiter la demande. Pioud Energy SAS traite ces données pour gérer le parrainage et répondre à la demande du proche. Elles sont destinées à notre équipe habilitée et à nos prestataires techniques. Vous pouvez exercer vos droits ou retirer votre accord à <a href="mailto:philippe.chretien@pioudenergy.fr" className="font-semibold underline">philippe.chretien@pioudenergy.fr</a>. Durée de conservation, base légale, droits et réclamation auprès de la CNIL : consultez notre <Link href="/politique-confidentialite" className="font-semibold underline">politique de confidentialité</Link>.</p>
          {siteKey && <TurnstileWidget key={widgetKey} siteKey={siteKey}/>}
          <button type="submit" className="btn-primary w-full justify-center disabled:cursor-not-allowed disabled:opacity-60" disabled={sending}>{sending ? "Envoi en cours…" : "Enregistrer le parrainage"}</button>
          </fieldset>
          {state.status !== "idle" && <p role="status" className={state.status === "error" ? "rounded-xl bg-red-50 p-3 text-sm text-red-700" : "text-sm text-ink-muted"}>{state.message}</p>}
        </form>
      )}
      <p className="mt-5 border-t border-ink/10 pt-4 text-center text-sm text-ink-muted">Une question ? Sarah Duvalle : <a className="font-semibold text-forest underline" href="tel:+33757942718">07 57 94 27 18</a>.</p>
    </section>
  );
}
