// Coordonnées de l'entreprise, lues depuis les variables d'environnement. Placeholders tant qu'elles ne sont pas renseignées.
export function company() {
  return {
    name: process.env.NEXT_PUBLIC_COMPANY_NAME || "Ohmio",
    bce: process.env.NEXT_PUBLIC_COMPANY_BCE || "[NUMÉRO BCE]",
    address: process.env.NEXT_PUBLIC_COMPANY_ADDRESS || "[ADRESSE]",
    phone: process.env.NEXT_PUBLIC_COMPANY_PHONE || "[TÉLÉPHONE]",
    phoneRaw: process.env.NEXT_PUBLIC_COMPANY_PHONE || undefined,
    email: process.env.NEXT_PUBLIC_COMPANY_EMAIL || "[E-MAIL]",
  };
}
