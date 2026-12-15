// ============= Full file contents =============
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BellRing,
  CalendarCheck,
  CheckCircle2,
  Clock,
  Download,
  FileCheck,
  Home,
  LogIn,
  MessageCircle,
  Mic,
  PenLine,
  ScanSearch,
  Target,
  Zap,
} from "lucide-react";
import Header from "@/components/Header";
import FooterSection from "@/components/FooterSection";
import BlogPreviewSection from "@/components/BlogPreviewSection";
import IntegrationsSection from "@/components/IntegrationsSection";
import ContactFormDialog from "@/components/ContactFormDialog";
import { Button } from "@/components/ui/button";
import agentImage from "@/assets/hero-agent-immobilier.jpg";
import wafyAssistPhone from "@/assets/wafy-assist-phone.png.asset.json";
import problemRepondAsset from "@/assets/problem-repond-agent.png.asset.json";
const problemRepondImg = problemRepondAsset.url;
import problemLeadsImg from "@/assets/problem-leads.jpg";
import problemBienAsset from "@/assets/problem-bien-agent.png.asset.json";
const problemBienImg = problemBienAsset.url;
import problemCentralImg from "@/assets/problem-central.jpg";
import AgentFAQSection from "@/components/AgentFAQSection";
import { AGENT_PRICING } from "@/data/agentPricing";

import { AGENT_SIGNUP_URL as AGENT_ACCOUNT_URL, AGENT_LOGIN_URL } from "@/data/agentAccess";

const agentFeatures = [
  {
    icon: Clock,
    title: "Agent IA 24/7",
    text: "Répond instantanément à chaque prospect, en texte ou en vocal, sur WhatsApp, Messenger et Instagram, même quand l'agence est fermée.",
  },
  {
    icon: ScanSearch,
    title: "Qualification & scoring",
    text: "Collecte les critères du projet et classe les leads par priorité : vos conseillers traitent les meilleures opportunités en premier.",
  },
  {
    icon: Home,
    title: "Matching lead → bien",
    text: "Trouve les biens qui correspondent au besoin dans votre catalogue et les présente au prospect. S'il n'y en a pas, Wafy cherche parmi les biens que les agences partenaires ont choisi de partager sur le réseau, et vous met en relation avec l'agence concernée pour collaborer.",
  },
  {
    icon: CalendarCheck,
    title: "Agenda & visites",
    text: "Propose des créneaux, planifie les visites et se synchronise avec votre Google Calendar.",
  },
  {
    icon: BellRing,
    title: "Relances automatiques",
    text: "Rappels de visite, gestion des no-show, suivi après visite et relance des prospects sans réponse.",
  },
  {
    icon: FileCheck,
    title: "Dossier locataire",
    text: "Collecte les pièces justificatives et relance automatiquement celles qui manquent.",
  },
];

const agentSteps = [
  {
    title: "Connectez Wafy à vos canaux. On s’occupe du reste.",
    text: "Sur WhatsApp, Messenger et Instagram, par écrit comme en vocal, en français, darija, arabe ou anglais — même quand l'agence est fermée.",
  },
  {
    title: "Wafy qualifie et score chaque lead",
    text: "Budget, secteur, critères du bien : Wafy collecte les critères du projet et classe les leads par priorité.",
  },
  {
    title: "Wafy matche le lead avec le bon bien",
    text: "Wafy recherche dans votre catalogue les biens qui correspondent au besoin et les présente au prospect.",
  },
  {
    title: "Wafy planifie la visite et vous briefe",
    text: "Créneaux proposés, visites planifiées, synchronisation Google Calendar — et le résumé de chaque échange dans votre dashboard.",
  },
];

const agentProblems = [
  {
    title: "Le premier qui répond remporte l'affaire",
    text: "Pendant que vous êtes en visite ou au téléphone, les messages s'accumulent. L'acheteur passe à une autre agence, et le propriétaire confie son mandat à celui qui l'a rappelé le premier.",
    image: problemRepondImg,
    alt: "Visite en cours alors que le téléphone sonne sans réponse sur le comptoir",
  },
  {
    title: "Des leads qui s'éteignent sans bruit",
    text: "Pas de relance après une visite, pas de suivi quand un prospect ne vient pas au rendez-vous. Vos meilleures opportunités refroidissent sans que vous le voyiez.",
    image: problemLeadsImg,
    alt: "Smartphone avec de nombreux messages et appels sans réponse",
  },
  {
    title: "Pas le bon bien ? Pas de vente.",
    text: "Le prospect veut un 3 pièces à Maârif et vous n'en avez aucun en portefeuille. Sans réseau d'agents pour partager vos biens, vous perdez le lead, et c'est un confrère qui conclut la vente.",
    image: problemBienImg,
    alt: "Agent montrant un catalogue de biens sur tablette à une cliente dubitative",
  },
  {
    title: "Un dossier, cinq endroits différents",
    text: "Fini les informations dispersées entre WhatsApp, les appels et les carnets de notes. Avec Wafy Immo, tout est centralisé dans un seul CRM. Votre assistant IA gère vos prospects, planifie vos visites, automatise vos relances et assure votre suivi commercial.",
    image: problemCentralImg,
    alt: "Agent immobilier consultant un tableau de bord unique réunissant visites, rappels et dossiers",
  },
];


const content = {
  agent: {
    name: "Agent immobilier",
    image: agentImage,
    headline: "Wafy Immo, le copilote IA des agents immobiliers",
    description:
      "Wafy Immo répond à vos prospects sur WhatsApp, Messenger et Instagram, en français, darija, arabe ou anglais, par écrit comme en vocal. Il les qualifie, leur propose les bons biens et planifie les visites. Si le bien n'est pas dans votre catalogue, Wafy vous met en relation avec une agence partenaire qui en a un. Et vous pilotez tout depuis WhatsApp.",
    nextTitle: "",
    nextCopy: "",
    points: [],
  },
} as const;

interface MetierPageProps {
  metier: keyof typeof content;
}

const MetierPage = ({ metier }: MetierPageProps) => {
  const [formOpen, setFormOpen] = useState(false);
  const page = content[metier];
  const isAgent = metier === "agent";

  useEffect(() => {
    document.title = `${page.headline} — Wafy Immo`;
    window.scrollTo(0, 0);
    return () => { document.title = "Wafy Immo — Copilote IA des agents immobiliers"; };
  }, [page]);

  return (
    <main>
      <Header />
      <section className="relative min-h-[min(78vh,760px)] flex items-center overflow-hidden pt-28 pb-20">
        <img src={page.image} alt={`${page.name} en échange avec un client`} className="absolute inset-0 h-full w-full object-cover" width={1600} height={1008} fetchPriority="high" />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/85 via-foreground/60 to-transparent" />
        <div className="container mx-auto relative z-10 px-6 md:px-12">
          <motion.div className="max-w-2xl" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <p className="font-semibold text-primary-foreground/80 mb-4">{page.name}</p>
            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight text-primary-foreground mb-6">{page.headline}</h1>
            <p className="text-lg md:text-xl text-primary-foreground/90 leading-relaxed mb-8">{page.description}</p>
            <div className="flex flex-wrap items-center gap-3">
              <Button variant="hero" size="lg" className="max-w-full px-4 sm:px-8" asChild>
                <a href={AGENT_ACCOUNT_URL}>
                  Activer gratuitement Wafy Immo
                </a>
              </Button>
              <Button variant="outline" size="lg" className="border-2 border-primary bg-primary-foreground text-primary hover:bg-primary-foreground hover:text-primary font-semibold text-base" asChild>
                <a href={AGENT_LOGIN_URL}>
                  <LogIn aria-hidden="true" />
                  Se connecter
                </a>
              </Button>
            </div>
            <p className="mt-4 text-sm font-medium text-primary-foreground/85 md:text-base">
              Profitez d’une période d’essai gratuite de {AGENT_PRICING.trial.durationDays} jours sans engagement !
            </p>
          </motion.div>
        </div>
      </section>

      {isAgent ? (
        <>
          <section className="section-padding scroll-mt-24 bg-card md:scroll-mt-28" id="problem">
            <div className="container mx-auto max-w-6xl">
              <motion.div
                className="grid gap-5 mb-9 md:mb-14 lg:grid-cols-12 lg:items-end lg:gap-10"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <div className="lg:col-span-7">
                  <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.18em] text-primary md:mb-4 md:text-xs">
                    Votre quotidien
                  </p>
                  <h2 className="text-2xl font-extrabold leading-[1.12] tracking-tight text-balance md:text-5xl">
                    <span className="block text-balance">Vous ne pouvez pas tout gérer.</span>
                    <span className="text-muted-foreground">Ni tout </span>
                    <span className="text-gradient">retenir</span>
                    <span className="text-muted-foreground">.</span>
                  </h2>
                </div>
                <div className="lg:col-span-5 lg:pb-1">
                  <p className="max-w-md text-sm leading-relaxed text-muted-foreground md:text-base">
                    Votre valeur, c'est le mandat et la signature. Wafy Immo s'occupe de tout le reste : la réponse aux prospects, la qualification, le bon bien et la visite planifiée.
                  </p>
                </div>
              </motion.div>

              <div className="flex flex-col gap-4 md:gap-6 lg:grid lg:grid-cols-2 lg:gap-x-12 lg:gap-y-11">
                {agentProblems.map((problem, i) => (
                  <motion.article
                    key={problem.title}
                    className="group flex min-w-0 flex-col overflow-hidden rounded-xl border border-border/70 bg-background shadow-sm transition-shadow duration-300 hover:shadow-md sm:flex-row sm:items-stretch lg:gap-6 lg:overflow-visible lg:rounded-none lg:border-0 lg:bg-transparent lg:shadow-none lg:hover:shadow-none"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                  >
                    <div className="relative h-32 w-full shrink-0 overflow-hidden sm:h-auto sm:w-[38%] lg:w-[46%] lg:rounded-xl">
                      <img
                        src={problem.image}
                        alt={problem.alt}
                        loading="lazy"
                        width={912}
                        height={736}
                        className="h-full w-full bg-muted object-cover text-transparent transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-foreground/10 to-transparent" />
                    </div>
                    <div className="relative flex min-w-0 flex-1 flex-col p-4 sm:p-3 lg:border-l lg:border-border/70 lg:py-1 lg:pl-6 lg:pr-0 xl:pl-8">
                      <div className="mb-2 flex items-center gap-2.5 lg:mb-3">
                        <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary tabular-nums">
                          0{i + 1}
                        </span>
                        <span className="relative h-px flex-1 bg-border">
                          <span className="absolute inset-0 origin-left scale-x-0 bg-primary transition-transform duration-500 ease-out group-hover:scale-x-100" />
                        </span>
                      </div>
                      <h3 className="mb-2 text-base font-bold leading-snug transition-colors group-hover:text-primary lg:mb-3 lg:text-xl">
                        {problem.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-muted-foreground lg:text-base">
                        {problem.text}
                      </p>
                    </div>
                  </motion.article>
                ))}
              </div>
            </div>
          </section>

          <section className="section-padding" id="how-it-works">
            <div className="container mx-auto max-w-6xl">
              <motion.div className="text-center max-w-3xl mx-auto mb-12" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                <h2 className="text-3xl md:text-4xl font-extrabold mb-4">
                  Comment ça marche ?
                </h2>
                <p className="text-muted-foreground">
                  De la première demande du prospect à la visite planifiée, Wafy Immo pilote chaque étape pendant que vos conseillers signent.
                </p>
              </motion.div>
              <div className="grid md:grid-cols-2 gap-6">
                {agentSteps.map((step, i) => (
                  <motion.div
                    key={step.title}
                    className="rounded-lg border border-border bg-card p-4 md:p-6"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                  >
                    <span className="inline-flex items-center justify-center h-8 w-8 md:h-9 md:w-9 rounded-full bg-primary/10 text-primary font-bold text-sm mb-3 md:mb-4">{i + 1}</span>
                    <h3 className="text-base md:text-lg font-bold mb-2">{step.title}</h3>
                    <p className="text-sm md:text-base text-muted-foreground leading-relaxed">{step.text}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          <IntegrationsSection />

          <div className="bg-background border-b border-border -mt-px pb-12 sm:pb-16 flex justify-center px-4">
            <Button variant="hero" size="lg" asChild>
              <a href={AGENT_ACCOUNT_URL}>Je veux tester</a>
            </Button>
          </div>

          <section className="section-padding bg-card" id="features">
            <div className="container mx-auto max-w-6xl">
              <motion.div className="text-center max-w-3xl mx-auto mb-12" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                <h2 className="text-3xl md:text-4xl font-extrabold mb-4">
                  Les fonctions <span className="text-gradient">essentielles</span>
                </h2>
                <p className="text-muted-foreground">
                  Toutes les fonctions dont votre agence a besoin pour répondre, qualifier, matcher et vendre — sans changer d'outil.
                </p>
              </motion.div>
              <div className="grid md:grid-cols-2 gap-6">
                {agentFeatures.map((feature, i) => (
                  <motion.div
                    key={feature.title}
                    className="rounded-lg border border-border bg-background p-4 md:p-6 flex gap-3 md:gap-4"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.06 }}
                  >
                    <span className="inline-flex items-center justify-center h-9 w-9 md:h-11 md:w-11 rounded-lg bg-primary/10 text-primary shrink-0">
                      <feature.icon className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-base md:text-lg font-bold mb-1.5">{feature.title}</h3>
                      <p className="text-sm md:text-base text-muted-foreground leading-relaxed">{feature.text}</p>
                    </div>
                  </motion.div>
                ))}
              </div>

              <motion.div
                className="mt-8 md:mt-12 rounded-lg border border-border bg-background p-5 md:p-10 grid md:grid-cols-2 gap-6 md:gap-8 items-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <div>
                  <p className="text-xs font-semibold tracking-[0.2em] uppercase text-primary mb-3">
                    SAWEL WAFY · VOTRE ASSISTANT SUR WHATSAPP
                  </p>
                  <h3 className="text-2xl md:text-3xl font-bold mb-4">Votre assistant personnel, sur WhatsApp.  
Demandez à Wafy.</h3>
                  <ul className="space-y-4">
                    {[
                      { icon: Download, label: "Rien à installer", text: "aucune application ni aucun logiciel à apprendre." },
                      { icon: MessageCircle, label: "Tout depuis WhatsApp", text: "vous pilotez votre activité là où vous êtes déjà." },
                      { icon: Mic, label: "À l'écrit ou en vocal", text: 'posez votre question à "Sawel Wafy" comme à un assistant.' },
                      { icon: Zap, label: "Des réponses immédiates", text: "vos visites, vos leads et vos relances arrivent directement dans WhatsApp." },
                    ].map((item) => (
                      <li key={item.label} className="flex items-start gap-3">
                        <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary ring-1 ring-primary/20">
                          <item.icon className="h-5 w-5" />
                        </span>
                        <p className="text-sm leading-relaxed text-muted-foreground">
                          <span className="font-semibold text-foreground">{item.label}&nbsp;:</span>{" "}
                          {item.text}
                        </p>
                      </li>
                    ))}
                  </ul>
                  <Button variant="hero" size="lg" asChild className="mt-6">
                    <a href={AGENT_ACCOUNT_URL}>Je veux tester</a>
                  </Button>
                </div>
                <img
                  src={wafyAssistPhone.url}
                  alt="Conversation WhatsApp avec Wafy Assist : visites de demain et leads à relancer"
                  className="w-full max-w-md mx-auto rounded-2xl shadow-xl"
                  loading="lazy"
                  width={1024}
                  height={1024}
                />
              </motion.div>

              <motion.div
                className="mt-8 md:mt-12 rounded-lg border border-border bg-background p-5 md:p-10"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <p className="text-xs font-semibold tracking-[0.2em] uppercase text-primary mb-3">Wafy Sender · Réactivation</p>
                <h3 className="text-2xl md:text-3xl font-bold mb-4">Vos anciens contacts valent de l'or. Réveillez-les.</h3>
                <p className="text-muted-foreground leading-relaxed max-w-3xl mb-8">
                  Importez votre fichier Excel de contacts. Wafy Sender recontacte vos prospects dormants, vos anciens clients et ceux qui cherchaient un bien que vous venez de rentrer.
                </p>
                <div className="grid md:grid-cols-3 gap-6">
                  {[
                    {
                      icon: Target,
                      title: "Des campagnes ciblées",
                      text: "Leads dormants, anciens clients, contacts qui correspondent à un nouveau bien : chaque message part vers la bonne personne.",
                    },
                    {
                      icon: PenLine,
                       title: "Un message personnalisé",
                      text: "Wafy reprend le projet et les critères de chaque contact. Rien à voir avec un envoi en masse générique.",
                    },
                    {
                      icon: CalendarCheck,
                      title: "Les réponses traitées jusqu'à la visite",
                      text: "Dès qu'un contact répond, l'agent IA prend le relais : il qualifie, propose les biens et planifie la visite.",
                    },
                  ].map((item, i) => (
                    <motion.div
                      key={item.title}
                      className="rounded-lg border border-border bg-card p-4 md:p-6"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.08 }}
                    >
                      <span className="inline-flex items-center justify-center h-10 w-10 rounded-lg bg-primary/10 text-primary mb-4">
                        <item.icon className="h-5 w-5" />
                      </span>
                      <h4 className="text-lg font-bold mb-2">{item.title}</h4>
                      <p className="text-sm md:text-base text-muted-foreground leading-relaxed">{item.text}</p>
                    </motion.div>
                  ))}
                </div>
                <p className="mt-8 text-lg font-semibold flex items-center gap-2">
                  <ArrowRight className="h-5 w-5 text-primary shrink-0" />
                  Votre base de contacts redevient une source de visites.
                </p>
              </motion.div>

            </div>
          </section>

          <section id="pricing" className="section-padding bg-background">
            <div className="container mx-auto max-w-5xl">
              <div className="mx-auto max-w-3xl text-center">
                <p className="text-xs font-semibold tracking-[0.2em] uppercase text-primary mb-3">Nos tarifs</p>
                <h2 className="text-3xl md:text-4xl font-extrabold leading-tight text-balance">
                  Une IA puissante. Un tarif accessible.
                </h2>
                <p className="mt-5 text-base md:text-lg text-muted-foreground leading-relaxed">
                  Que vous soyez agent indépendant, agence immobilière ou promoteur, Wafy Immo s’adapte à votre activité et à votre croissance.
                </p>
                <p className="mt-5 flex items-center justify-center gap-2 text-base font-semibold text-primary md:text-lg">
                  <CheckCircle2 className="h-5 w-5 shrink-0" aria-hidden="true" />
                  Profitez d’une période d’essai gratuite de {AGENT_PRICING.trial.durationDays} jours sans engagement !
                </p>
              </div>

              <div className="mt-10 grid gap-5 md:grid-cols-2 md:gap-6">
                <article className="flex flex-col rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
                  <h3 className="text-lg font-bold">Découvrez Wafy Immo</h3>
                  <p className="mt-5 flex flex-wrap items-baseline gap-x-2">
                    <span className="text-3xl font-extrabold">{AGENT_PRICING.trial.priceMad} DH</span>
                    <span className="text-sm text-muted-foreground">/ {AGENT_PRICING.trial.durationDays} jours</span>
                  </p>
                  <p className="mt-5 text-sm sm:text-base">Testez Wafy Immo en conditions réelles.</p>
                  <ul className="mt-6 flex-1 space-y-4 border-t border-border pt-6 text-sm sm:text-base">
                    {[
                      "CRM immobilier",
                      "Agent IA WhatsApp 24h/24",
                      "Qualification des prospects",
                      "Recommandation de biens",
                      "Planification des visites",
                    ].map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-secondary" aria-hidden="true" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Button variant="hero" size="lg" asChild className="mt-8 w-full">
                    <a href={AGENT_ACCOUNT_URL}>Démarrer mon essai gratuit</a>
                  </Button>
                  <p className="mt-4 text-center text-xs sm:text-sm text-muted-foreground">
                    {AGENT_PRICING.trial.durationDays} jours ou {AGENT_PRICING.trial.prospectLimit} prospects, jusqu’à {AGENT_PRICING.trial.propertyLimit} biens.
                  </p>
                </article>

                <article className="flex flex-col rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
                  <h3 className="text-lg font-bold">Poursuivez l’expérience</h3>
                  <p className="mt-5 text-sm text-muted-foreground">À partir de</p>
                  <p className="mt-1 flex flex-wrap items-baseline gap-x-2">
                    <span className="sr-only">Prix de référence :</span>
                    <del className="text-xl text-muted-foreground">{AGENT_PRICING.subscription.referencePriceMad} DH</del>
                    <span className="sr-only">Prix promotionnel :</span>
                    <span className="text-3xl font-extrabold text-primary">{AGENT_PRICING.subscription.startingPriceMad} DH</span>
                    <span className="text-sm text-muted-foreground">HT/mois</span>
                  </p>
                  <span className="mt-3 self-start rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">Promotion</span>
                  <p className="mt-5 text-sm sm:text-base">Un abonnement qui évolue avec votre activité.</p>
                  <ul className="mt-6 flex-1 space-y-4 border-t border-border pt-6 text-sm sm:text-base">
                    {[
                      `${AGENT_PRICING.subscription.monthlyProspectLimit} prospects par mois dès l’offre d’entrée`,
                      "Catalogue de biens illimité",
                      "Gestion des collaborateurs",
                      "Rapports de performance",
                      "Offres adaptées à vos besoins",
                    ].map((feature) => (
                      <li key={feature} className="flex items-start gap-3">
                        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-secondary" aria-hidden="true" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </div>

              <p className="mt-8 text-center text-base sm:text-lg font-bold">
                Moins de tâches. Plus de visites. Plus d’opportunités.
              </p>
            </div>
          </section>

          <AgentFAQSection />
        </>
      ) : (
        <section className="section-padding bg-background">
          <div className="container mx-auto max-w-6xl grid md:grid-cols-2 gap-10 md:gap-20 items-start">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold leading-tight mb-5">{page.nextTitle}</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">{page.nextCopy}</p>
            </div>
            <ul className="space-y-6 md:pt-2">
              {page.points.map((point) => (
                <li key={point} className="flex gap-4 text-lg font-medium border-b border-border pb-5">
                  <CheckCircle2 className="h-6 w-6 text-secondary shrink-0" />{point}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <BlogPreviewSection />
      <FooterSection />
      <ContactFormDialog open={formOpen} onOpenChange={setFormOpen} />
    </main>
  );
};

export default MetierPage;
