import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Building2, Compass, Target, Users } from "lucide-react";
import Header from "@/components/Header";
import FooterSection from "@/components/FooterSection";
import ContactFormDialog from "@/components/ContactFormDialog";
import { Button } from "@/components/ui/button";
import { AGENT_SIGNUP_URL } from "@/data/agentAccess";
import { SITE_URL, usePageSeo } from "@/hooks/usePageSeo";

const APropos = () => {
  const [formOpen, setFormOpen] = useState(false);

  usePageSeo({
    title: "À propos de Wafy Immo | Copilote IA immobilier au Maroc",
    description:
      "Découvrez Wafy Immo : notre mission, notre vision et notre plateforme CRM + assistant IA pensée pour les agents, agences et promoteurs immobiliers au Maroc.",
    path: "/a-propos",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Accueil", item: `${SITE_URL}/` },
          { "@type": "ListItem", position: 2, name: "À propos", item: `${SITE_URL}/a-propos` },
        ],
      },
    ],
  });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main>
      <Header />

      <section className="bg-card pt-28 pb-16 md:pt-36 md:pb-24">
        <div className="container mx-auto max-w-4xl px-6 text-center">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            À propos de Wafy Immo
          </p>
          <h1 className="text-4xl font-extrabold leading-tight text-balance md:text-6xl">
            L’immobilier, <span className="text-gradient">autrement.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground md:text-xl">
            Wafy Immo est un copilote IA et un CRM nouvelle génération conçu pour les professionnels de l’immobilier au Maroc.
          </p>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
            Notre ambition : rendre l’expérience immobilière plus simple, plus intelligente et plus efficace pour chaque agent, agence et promoteur.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="container mx-auto grid max-w-5xl gap-8 md:grid-cols-2">
          <article className="rounded-2xl border border-border bg-card p-8">
            <Target className="h-7 w-7 text-primary" aria-hidden="true" />
            <p className="mt-4 text-xs font-semibold uppercase tracking-[0.18em] text-primary">Notre Mission</p>
            <h2 className="mt-2 text-2xl font-extrabold text-balance">
              Simplifier chaque étape de la relation client immobilière.
            </h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Permettre aux professionnels de répondre instantanément à chaque lead sur WhatsApp, de qualifier les besoins, de planifier les visites et d’automatiser les relances grâce à des solutions intelligentes et connectées.
            </p>
          </article>

          <article className="rounded-2xl border border-border bg-card p-8">
            <Compass className="h-7 w-7 text-primary" aria-hidden="true" />
            <p className="mt-4 text-xs font-semibold uppercase tracking-[0.18em] text-primary">Notre Vision</p>
            <h2 className="mt-2 text-2xl font-extrabold text-balance">
              Réinventer l’expérience immobilière au Maroc.
            </h2>
            <p className="mt-4 leading-relaxed text-muted-foreground">
              Construire un marché immobilier plus réactif, structuré et connecté, où la technologie facilite les échanges et transforme chaque demande en opportunité concrète.
            </p>
          </article>
        </div>
      </section>

      <section className="section-padding bg-card">
        <div className="container mx-auto max-w-5xl">
          <h2 className="text-center text-3xl font-extrabold md:text-4xl">
            Une plateforme, deux expériences
          </h2>
          <div className="mt-10 grid gap-8 md:grid-cols-2">
            <article className="flex flex-col justify-between rounded-2xl border border-border bg-background p-8">
              <div>
                <Users className="h-7 w-7 text-primary" aria-hidden="true" />
                <h3 className="mt-4 text-2xl font-bold">Vous êtes agent ou agence immobilière ?</h3>
                <p className="mt-4 leading-relaxed text-muted-foreground">
                  Centralisez vos biens et vos leads dans un seul CRM intelligent et laissez votre assistant IA répondre sur WhatsApp 24h/24, qualifier les demandes, planifier vos visites et assurer vos relances sans oubli.
                </p>
              </div>
              <div className="mt-8">
                <Button variant="hero" size="lg" asChild>
                  <Link to="/">
                    Découvrir l’offre Agent
                    <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>
              </div>
            </article>

            <article className="flex flex-col justify-between rounded-2xl border border-border bg-background p-8">
              <div>
                <Building2 className="h-7 w-7 text-primary" aria-hidden="true" />
                <h3 className="mt-4 text-2xl font-bold">Vous êtes promoteur immobilier ?</h3>
                <p className="mt-4 leading-relaxed text-muted-foreground">
                  Traitez vos campagnes multi-projets à grande échelle, suivez vos KPI’s commerciaux en temps réel et invitez vos leads en exclusivité à vos Journées Portes Ouvertes avec Wafy Event.
                </p>
              </div>
              <div className="mt-8">
                <Button variant="outline" size="lg" asChild>
                  <Link to="/promoteur-immobilier">
                    Découvrir l’offre Promoteur
                    <ArrowRight className="ml-2 h-4 w-4" aria-hidden="true" />
                  </Link>
                </Button>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="section-padding">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="text-2xl font-extrabold text-balance md:text-4xl">
            Wafy Immo — L’immobilier, plus réactif. Plus intelligent.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-muted-foreground md:text-lg">
            Le copilote IA WhatsApp des professionnels de l’immobilier au Maroc, conçu par BIRDEV à Casablanca.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button variant="hero" size="lg" asChild>
              <a href={AGENT_SIGNUP_URL}>Démarrer mon essai gratuit</a>
            </Button>
            <Button variant="outline" size="lg" onClick={() => setFormOpen(true)}>
              Demander une démo
            </Button>
          </div>
        </div>
      </section>

      <FooterSection onOpenForm={() => setFormOpen(true)} />
      <ContactFormDialog open={formOpen} onOpenChange={setFormOpen} />
    </main>
  );
};

export default APropos;