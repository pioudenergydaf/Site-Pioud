export const choices = {
  newsletter: "Je souhaite recevoir chaque mois par e-mail les conseils de Pioud Energy pour utiliser et entretenir mes équipements.",
  followUp: "Je souhaite que Pioud Energy m’appelle une fois après l’installation pour faire le point sur le fonctionnement de mes équipements.",
};

export function preferenceRecord(data: Record<string, unknown>, source: string) {
  return {
    origine_preferences: source,
    date_preferences: new Date().toISOString(),
    newsletter: data.newsletter === "yes" ? choices.newsletter : "Non demandé",
    appel_apres_installation: data.followUp === "yes" ? choices.followUp : "Non demandé",
  };
}
