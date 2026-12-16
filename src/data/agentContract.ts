import type { Database } from "@/integrations/supabase/types";

export type ContractRow = Database["public"]["Tables"]["contracts"]["Row"];
/** What the secret link exposes: everything except internal identifiers. */
export type PublicContract = Omit<ContractRow, "id" | "created_by" | "accepted_ip">;

export type PlanId = "starter" | "pro" | "business";
export type FormulaId = "annuelle" | "mensuelle";

export const CONTRACT_PROVIDER = {
  name: "MYCELIACORE",
  description: "SARL AU au capital de 100 000 MAD, commercialisant la solution Wafy Immo.",
  address: "Technopark Casablanca, B312 Route de Nouaceur, Casablanca.",
  registration: "RC Casablanca 659623 – ICE 003629582000095.",
  representative: "M. Mohammed Ait Addi, gérant",
};

export const ANNUAL_DISCOUNT = 0.2;
export const MAX_INSTALLMENTS = 3;

export interface ContractPlan {
  id: PlanId;
  name: string;
  monthlyMad: number;
  prospects: string;
  followUps: string;
  whatsappNumbers: string;
  studioCredits: string;
  support: string;
}

export const CONTRACT_PLANS: ContractPlan[] = [
  { id: "starter", name: "Starter", monthlyMad: 250, prospects: "100", followUps: "—", whatsappNumbers: "1", studioCredits: "10", support: "24 heures ouvrées" },
  { id: "pro", name: "Pro", monthlyMad: 450, prospects: "200", followUps: "50", whatsappNumbers: "1", studioCredits: "50", support: "4 heures ouvrées" },
  { id: "business", name: "Business", monthlyMad: 950, prospects: "800", followUps: "100", whatsappNumbers: "Jusqu'à 3", studioCredits: "70", support: "1 heure ouvrée, interlocuteur dédié" },
];

export const VOICE_ACTIVATION_ID = "voice_activation";

export interface ContractOption { id: string; label: string; priceMad: number }

export const CONTRACT_OPTIONS: ContractOption[] = [
  { id: VOICE_ACTIVATION_ID, label: "Agent IA vocal – activation", priceMad: 800 },
  { id: "voice_100", label: "Pack 100 minutes vocales", priceMad: 250 },
  { id: "voice_300", label: "Pack 300 minutes vocales", priceMad: 660 },
  { id: "voice_1000", label: "Pack 1 000 minutes vocales", priceMad: 2000 },
  { id: "credits_100", label: "Recharge 100 crédits prospects ou relances", priceMad: 250 },
  { id: "studio_30", label: "Recharge 30 crédits Wafy Studio IA", priceMad: 30 },
];

export const CONTRACT_INCLUDED = [
  "CRM immobilier : prospects, historique des échanges et suivi commercial.",
  "Agent IA conversationnel multilingue, 24 h/24. Il comprend les messages écrits et les notes vocales, et répond par écrit.",
  "Qualification des prospects et recommandation automatique de biens.",
  "Catalogue de biens illimité, agenda des visites et gestion des collaborateurs.",
  "Rapport mensuel de performance.",
];

export const getPlan = (id: string) => CONTRACT_PLANS.find((p) => p.id === id) ?? CONTRACT_PLANS[0];

/** Annual price = 12 months with the 20 % discount (Annexe 2). */
export const annualPriceMad = (plan: ContractPlan) => Math.round(plan.monthlyMad * 12 * (1 - ANNUAL_DISCOUNT));

/** The voice agent activation is offered with the Business plan. */
export const optionPriceMad = (option: ContractOption, planId: string) =>
  option.id === VOICE_ACTIVATION_ID && planId === "business" ? 0 : option.priceMad;

export interface ContractSummary {
  subscriptionMad: number;
  period: "an" | "mois";
  installments: number;
  installmentMad: number;
  options: { id: string; label: string; priceMad: number }[];
  optionsMad: number;
}

export const contractSummary = (c: Pick<ContractRow, "plan" | "formula" | "installments" | "options">): ContractSummary => {
  const plan = getPlan(c.plan);
  const annual = c.formula === "annuelle";
  const subscriptionMad = annual ? annualPriceMad(plan) : plan.monthlyMad;
  const installments = annual ? Math.min(Math.max(c.installments || 1, 1), MAX_INSTALLMENTS) : 1;
  const options = CONTRACT_OPTIONS.filter((o) => c.options.includes(o.id)).map((o) => ({
    id: o.id,
    label: o.label,
    priceMad: optionPriceMad(o, c.plan),
  }));
  return {
    subscriptionMad,
    period: annual ? "an" : "mois",
    installments,
    installmentMad: Math.round((subscriptionMad / installments) * 100) / 100,
    options,
    optionsMad: options.reduce((sum, o) => sum + o.priceMad, 0),
  };
};

export const formatMad = (n: number) =>
  `${n.toLocaleString("fr-FR", { maximumFractionDigits: 2 }).replace(/[\u202f\u00a0]/g, " ")} DH`;

export const formatDateFr = (iso: string | null | undefined) =>
  iso ? new Date(iso).toLocaleDateString("fr-FR", { day: "2-digit", month: "long", year: "numeric" }) : "";

const PREVIEW_HOST = /localhost|127\.0\.0\.1|lovableproject\.com|id-preview--/;
const PUBLIC_SITE = "https://immo.wafypro.ma";

/** Secret link sent to the client; always points at the public site, never at the editor preview. */
export const contractLink = (token: string, origin = window.location.origin) =>
  `${PREVIEW_HOST.test(origin) ? PUBLIC_SITE : origin}/contrat/${token}`;

/** Empty contract shown to the team as the model of what a client will receive. */
export const BLANK_CONTRACT: PublicContract = {
  token: "",
  status: "en_attente",
  company_name: "",
  legal_form: "",
  address: "",
  rc: "",
  ice: "",
  representative_name: "",
  representative_role: "",
  email: "",
  whatsapp: "",
  plan: "",
  formula: "",
  installments: 1,
  options: [],
  payment_method: "",
  activation_date: null,
  whatsapp_numbers: "",
  billing_contact: "",
  users_to_create: "",
  accepted_at: null,
  accepted_name: null,
  created_at: "",
  updated_at: "",
};

/** Digits WhatsApp expects: international format without "+", Moroccan local numbers (06…) get 212. */
export const whatsappDigits = (phone: string) => {
  const digits = phone.replace(/\D/g, "").replace(/^00/, "");
  return digits.startsWith("0") ? `212${digits.slice(1)}` : digits;
};

export const contractWhatsappMessage = (c: Pick<ContractRow, "company_name" | "representative_name">, link: string) =>
  `Bonjour${c.representative_name.trim() ? ` ${c.representative_name.trim()}` : ""}, voici le contrat d'abonnement Wafy Immo préparé pour ${c.company_name.trim() || "votre agence"}. ` +
  `Vous pouvez le lire et l'accepter en ligne via ce lien confidentiel : ${link}`;

/** Opens WhatsApp on the client's number (or the contact picker when none is saved) with the secret link prefilled. */
export const contractWhatsappUrl = (
  c: Pick<ContractRow, "company_name" | "representative_name" | "whatsapp" | "token">,
  origin = window.location.origin,
) => `https://wa.me/${whatsappDigits(c.whatsapp)}?text=${encodeURIComponent(contractWhatsappMessage(c, contractLink(c.token, origin)))}`;
