import type { Locale } from "@/i18n/locale-storage";

const en: Record<string, unknown> = {
  lang: {
    switch: "Switch language",
    english: "English",
    french: "French",
  },
  nav: {
    home: "Home",
    about: "About",
    services: "Services",
    scholarship: "Scholarship",
    partners: "Partners",
    elearning: "E‑Learning",
    contact: "Contact",
    admin: "Admin",
    book: "Book Appointment",
    open_menu: "Open menu",
    close_menu: "Close menu",
    staff_login: "Admin login",
  },
  footer: {
    company: "Company",
    programs: "Programs",
    support: "Support",
    follow: "Follow",
    tagline:
      "Your global study & visa partner. Guidance for study abroad and visa applications.",
    contact_us: "Contact us",
    explore_services: "Explore services",
    rights: "© 2026 CanadaVisaConsultant Company Parrot. All rights reserved.",
    privacy: "Privacy",
    terms: "Terms",
  },
  home: {
    badge: "Study & visa guidance",
    title: "CANADAVISA CONSULTANT",
    lead:
      "We help you choose the right country and program, prepare documents, and submit strong applications.",
    why_title: "Why Choose PARROT CANADA VISA CONSULTANT COMPANY",
    why: {
      one_title: "REPUTATION AND EXPERIENCE",
      one_body: "Company reputation and track record.",
      two_title: "ETHICAL PRACTICES",
      two_body: "We adhere to ethical and professional standards.",
      three_title: "CUSTOMER SUPPORT",
      three_body: "Support even after you obtain your visa.",
    },
    study_abroad: "STUDY AND VISIT ABROAD",
    visa_application: "VISA APPLICATION",
  },
  contact: {
    title: "Book an appointment",
    lead: "Share your goal and we’ll respond with the next steps and required documents.",
    form: {
      full_name: "Full name",
      email: "Email",
      subject: "Subject",
      message: "Message",
      send: "Send message",
    },
    note:
      "This form will be connected to the Laravel backend (contact inbox) next.",
  },
};

const fr: Record<string, unknown> = {
  lang: {
    switch: "Changer de langue",
    english: "Anglais",
    french: "Français",
  },
  nav: {
    home: "Accueil",
    about: "À propos",
    services: "Services",
    scholarship: "Bourses",
    partners: "Partenaires",
    elearning: "E‑Learning",
    contact: "Contact",
    admin: "Admin",
    book: "Prendre rendez‑vous",
    open_menu: "Ouvrir le menu",
    close_menu: "Fermer le menu",
    staff_login: "Connexion admin",
  },
  footer: {
    company: "Entreprise",
    programs: "Programmes",
    support: "Support",
    follow: "Suivre",
    tagline:
      "Votre partenaire mondial pour les études et les visas. Accompagnement pour études à l’étranger et demandes de visa.",
    contact_us: "Nous contacter",
    explore_services: "Voir les services",
    rights: "© 2026 CanadaVisaConsultant Company Parrot. Tous droits réservés.",
    privacy: "Confidentialité",
    terms: "Conditions",
  },
  home: {
    badge: "Conseil études & visas",
    title: "CANADAVISA CONSULTANT",
    lead:
      "Nous vous aidons à choisir le bon pays et programme, préparer les documents et déposer une demande solide.",
    why_title: "Pourquoi choisir PARROT CANADA VISA CONSULTANT COMPANY",
    why: {
      one_title: "RÉPUTATION ET EXPÉRIENCE",
      one_body: "Réputation et historique de l’entreprise.",
      two_title: "PRATIQUES ÉTHIQUES",
      two_body: "Respect des normes éthiques et professionnelles.",
      three_title: "ASSISTANCE CLIENT",
      three_body: "Assistance même après l’obtention du visa.",
    },
    study_abroad: "ÉTUDIER ET VISITER À L’ÉTRANGER",
    visa_application: "DEMANDE DE VISA",
  },
  contact: {
    title: "Prendre rendez‑vous",
    lead:
      "Partagez votre objectif et nous répondrons avec les prochaines étapes et les documents requis.",
    form: {
      full_name: "Nom complet",
      email: "Email",
      subject: "Sujet",
      message: "Message",
      send: "Envoyer",
    },
    note:
      "Ce formulaire sera bientôt connecté au backend Laravel (boîte de réception).",
  },
};

function get(obj: unknown, path: string): unknown {
  const parts = path.split(".");
  let cur: any = obj;
  for (const p of parts) {
    if (!cur || typeof cur !== "object") return undefined;
    cur = cur[p];
  }
  return cur;
}

export function translate(locale: Locale, path: string): string {
  const dict = locale === "fr" ? fr : en;
  const value = get(dict, path);
  return typeof value === "string" ? value : path;
}

