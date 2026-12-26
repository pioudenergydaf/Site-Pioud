import { randomInt } from "node:crypto";
import { NextResponse } from "next/server";
import { Resend } from "resend";
import { parseRecipients, resolveSender, sendMail } from "@/lib/mailer";
import { getClientMeta, isRateLimited } from "@/lib/pac-lead";
import { parseReferral, PARRAINAGE_CONSENT, PARRAINAGE_DEADLINE } from "@/lib/parrainage";

export const runtime = "nodejs";
const fail = (message: string, status: number) => NextResponse.json({ success: false, message }, { status });
const escape = (value: string) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

// Sans caractères ambigus (0/O, 1/I/L).
const CODE_ALPHABET = "23456789ABCDEFGHJKMNPQRSTUVWXYZ";
const newCode = () => "PIOUD-" + Array.from({ length: 6 }, () => CODE_ALPHABET[randomInt(CODE_ALPHABET.length)]).join("");
const readCode = (value: unknown) => {
  const code = typeof value === "string" ? value.trim().toUpperCase() : "";
  return /^PIOUD-[2-9A-HJKMNP-Z]{6}$/.test(code) ? code : "";
};

export async function POST(request: Request) {
  if (Date.now() > Date.parse(PARRAINAGE_DEADLINE)) return fail("L'offre de parrainage de Noël est terminée.", 410);
  const meta = getClientMeta(request);
  if (isRateLimited("parrainage:" + meta.ip)) return fail("Trop de demandes. Réessayez dans quelques minutes.", 429);
  let payload: Record<string, unknown>;
  try {
    const body = await request.text();
    if (body.length > 10000) return fail("Demande trop volumineuse.", 413);
    const parsed: unknown = JSON.parse(body);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return fail("Demande invalide.", 400);
    payload = parsed as Record<string, unknown>;
  } catch {
    return fail("Demande invalide.", 400);
  }
  const parsed = parseReferral(payload);
  if (!parsed.lead) return fail(parsed.error, 422);
  const { lead } = parsed;
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (secret) {
    const token = typeof payload["cf-turnstile-response"] === "string" ? payload["cf-turnstile-response"] : "";
    if (!token || token.length > 2048) return fail("Vérification anti-spam manquante.", 422);
    try {
      const verification = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body: new URLSearchParams({ secret, response: token }) });
      const result = await verification.json() as { success?: boolean };
      if (!verification.ok || !result.success) return fail("Vérification anti-spam échouée. Réessayez.", 422);
    } catch {
      return fail("Vérification anti-spam indisponible. Réessayez.", 502);
    }
  }
  const apiKey = process.env.RESEND_API_KEY;
  const recipients = parseRecipients(process.env.PARRAINAGE_RECIPIENT_EMAIL || "sarah.duvalle@pioudenergy.fr");
  if (!apiKey || !recipients.length) return fail("Service d'envoi indisponible. Merci de réessayer.", 503);
  const sender = resolveSender(process.env.CONTACT_SENDER_EMAIL);
  const date = meta.receivedAt.toISOString();
  // Le filleul peut reprendre le code de son parrain pour relier les deux demandes.
  const given = lead.role === "filleul" ? readCode(payload.referralCode) : "";
  if (lead.role === "filleul" && !given && typeof payload.referralCode === "string" && payload.referralCode.trim()) return fail("Code parrainage invalide (format PIOUD-XXXXXX). Corrigez-le ou laissez le champ vide.", 422);
  const code = given || newCode();
  const rows: [string, string][] = [
    [given ? "Code parrainage (saisi par le filleul)" : "Code parrainage (attribué)", code],
    ["Parcours", lead.role === "parrain" ? "Inscription par le parrain (à la demande du proche)" : "Inscription par le filleul"],
    ["Parrain", lead.sponsorName],
    ["Téléphone du parrain", lead.sponsorPhone || "Non renseigné"],
    ["Proche / filleul", lead.candidateName],
    ["Téléphone", lead.candidatePhone],
    ["E-mail", lead.candidateEmail || "Non renseigné"],
    ["Code postal", lead.postalCode],
    ["Chauffage", lead.heating || "Non renseigné"],
    ["Date de la demande", date],
    ["Déclaration d'accord", PARRAINAGE_CONSENT[lead.role]],
    ["Source", "parrainage-noel-2026"],
  ];
  const guidance = lead.role === "parrain" ? "Inscription indirecte : ne pas rappeler le proche sur la seule déclaration du parrain. Attendre une demande de rappel explicite du proche et conserver sa preuve. Informer le proche de la provenance de ses données et de ses droits conformément à l’article 14 du RGPD." : "Demande directe : conserver la preuve de la demande expresse. Rappeler uniquement pour ce projet dans les cinq jours ouvrables suivant la demande.";
  const text = rows.map(([label, value]) => `${label}: ${value}`).join("\n") + "\n\nPrime à confirmer après étude. " + guidance;
  const html = `<h2>Nouveau parrainage de Noël – Pioud Energy</h2><table cellpadding="8" style="border-collapse:collapse">${rows.map(([label, value]) => `<tr><th align="left">${escape(label)}</th><td>${escape(value)}</td></tr>`).join("")}</table><p>Prime à confirmer après étude. ${escape(guidance)}</p>`;
  const result = await sendMail(new Resend(apiKey), {
    from: sender.from, to: recipients, subject: `Nouveau parrainage Noël – Pioud Energy – ${code}`, html, text,
    replyTo: lead.role === "filleul" ? lead.candidateEmail || undefined : undefined,
  }, "parrainage");
  if (!result.ok || !result.id) return fail("La demande n'a pas pu être transmise. Réessayez ou contactez Sarah.", 502);
  return NextResponse.json({ success: true, message: "Votre demande a bien été transmise à notre équipe.", code });
}
