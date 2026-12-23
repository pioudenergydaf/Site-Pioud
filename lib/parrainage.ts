export const PARRAINAGE_DEADLINE = "2027-01-31T23:59:59+01:00";
export const PARRAINAGE_CONSENT = {
  parrain: "Je confirme que mon proche m'a expressément demandé d'enregistrer sa demande, m'a autorisé à transmettre ses coordonnées et souhaite être contacté par Pioud Energy pour l'étude de ce projet.",
  filleul: "Je demande expressément à Pioud Energy de me rappeler au sujet de mon projet de pompe à chaleur et de ma demande de parrainage.",
} as const;

export const HEATINGS = ["Gaz", "Fioul", "Charbon", "Autre", "Je ne sais pas"] as const;
export type ReferralRole = keyof typeof PARRAINAGE_CONSENT;
export type Referral = {
  role: ReferralRole;
  sponsorName: string;
  sponsorPhone: string;
  candidateName: string;
  candidatePhone: string;
  candidateEmail: string;
  postalCode: string;
  heating: string;
};
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^(0|\+33)[1-9]\d{8}$/;
function field(value: unknown, limit: number) {
  if (typeof value !== "string" || value.length > limit || /[\r\n]/.test(value)) return "";
  return value.trim();
}
function phone(value: unknown) {
  return field(value, 30).replace(/[\s.()-]/g, "");
}

export function parseReferral(raw: unknown): { lead: Referral; error?: never } | { lead?: never; error: string } {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return { error: "Demande invalide." };
  const input = raw as Record<string, unknown>;
  const role = input.role;
  if (role !== "parrain" && role !== "filleul") return { error: "Choisissez votre type de parrainage." };
  const sponsorName = field(input.sponsorName, 120);
  const sponsorPhone = role === "parrain" ? phone(input.sponsorPhone) : "";
  const candidateName = field(input.candidateName, 120);
  const candidatePhone = phone(input.candidatePhone);
  const candidateEmail = field(input.candidateEmail, 254);
  const postalCode = field(input.postalCode, 5);
  const heating = field(input.heating, 40);
  if (sponsorName.length < 2) return { error: "Indiquez le nom et le prénom du parrain." };
  if (role === "parrain" && !phonePattern.test(sponsorPhone)) return { error: "Téléphone du parrain invalide." };
  if (candidateName.length < 2) return { error: "Indiquez le nom et le prénom du proche." };
  if (!phonePattern.test(candidatePhone)) return { error: "Téléphone du proche invalide." };
  if (input.candidateEmail && (!candidateEmail || !emailPattern.test(candidateEmail))) return { error: "Adresse e-mail invalide." };
  if (!/^\d{5}$/.test(postalCode)) return { error: "Code postal à cinq chiffres requis." };
  if (input.heating && !(HEATINGS as readonly string[]).includes(heating)) return { error: "Chauffage actuel invalide." };
  if (input.consent !== true) return { error: "Votre accord est nécessaire pour traiter cette demande." };
  return { lead: { role, sponsorName, sponsorPhone, candidateName, candidatePhone, candidateEmail, postalCode, heating } };
}
