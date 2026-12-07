// Coordonnées publiques de l'entreprise. Les variables d'environnement Vercel, si elles sont renseignées, ont la priorité.
export function company() {
  return {
    name: process.env.NEXT_PUBLIC_COMPANY_NAME || "Ohmio",
    vat: process.env.NEXT_PUBLIC_COMPANY_BCE || "BE 0677.933.295",
    address: process.env.NEXT_PUBLIC_COMPANY_ADDRESS || "Rue des Petits Bois 14, 7534 Maulde (Tournai)",
    phone: process.env.NEXT_PUBLIC_COMPANY_PHONE || "[TÉLÉPHONE]",
    phoneRaw: process.env.NEXT_PUBLIC_COMPANY_PHONE || undefined,
    email: process.env.NEXT_PUBLIC_COMPANY_EMAIL || "info@ohmio.be",
  };
}
