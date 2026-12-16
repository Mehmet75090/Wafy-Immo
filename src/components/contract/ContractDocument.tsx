import { Check } from "lucide-react";
import {
  CONTRACT_INCLUDED,
  CONTRACT_OPTIONS,
  CONTRACT_PLANS,
  CONTRACT_PROVIDER,
  annualPriceMad,
  contractSummary,
  formatDateFr,
  formatMad,
  optionPriceMad,
  type PublicContract,
} from "@/data/agentContract";
import { CONTRACT_ARTICLES, CONTRACT_CGU, type ContractSection } from "@/data/agentContractText";

const val = (v: string | null | undefined) => (v && v.trim() ? v : "—");

const Box = ({ checked }: { checked: boolean }) => (
  <span
    aria-hidden="true"
    className={`inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-sm border ${
      checked ? "border-primary bg-primary text-primary-foreground" : "border-muted-foreground/50"
    }`}
  >
    {checked && <Check className="h-3 w-3" />}
  </span>
);

const Sections = ({ sections }: { sections: ContractSection[] }) => (
  <>
    {sections.map((s) => (
      <section key={s.title} className="mt-6 break-inside-avoid-page">
        <h3 className="text-lg font-semibold text-foreground">{s.title}</h3>
        <div className="mt-2 space-y-2 text-sm leading-relaxed text-foreground/80">
          {s.blocks.map((b, i) => {
            if ("p" in b) return <p key={i}>{b.p}</p>;
            if ("h" in b) return <h4 key={i} className="pt-2 font-semibold text-foreground">{b.h}</h4>;
            return (
              <ul key={i} className="list-disc space-y-1 pl-5">
                {b.ul.map((item, j) =>
                  typeof item === "string" ? (
                    <li key={j}>{item}</li>
                  ) : (
                    <li key={j}>
                      {item.text}
                      <ul className="mt-1 list-[circle] space-y-1 pl-5">
                        {item.sub.map((sub) => <li key={sub}>{sub}</li>)}
                      </ul>
                    </li>
                  ),
                )}
              </ul>
            );
          })}
        </div>
      </section>
    ))}
  </>
);

const planRows: { label: string; value: (p: (typeof CONTRACT_PLANS)[number]) => string }[] = [
  { label: "Prix mensuel HT", value: (p) => formatMad(p.monthlyMad) },
  { label: "Prix annuel HT (−20 %)", value: (p) => formatMad(annualPriceMad(p)) },
  { label: "Prospects / mois", value: (p) => p.prospects },
  { label: "Relances automatiques / mois", value: (p) => p.followUps },
  { label: "Numéros WhatsApp", value: (p) => p.whatsappNumbers },
  { label: "Facebook et Instagram", value: () => "Inclus" },
  { label: "Crédits Wafy Studio IA / mois", value: (p) => p.studioCredits },
  { label: "Support WhatsApp : délai de première réponse", value: (p) => p.support },
  { label: "Activation de l'agent IA vocal", value: (p) => (p.id === "business" ? "Offerte" : "800 DH HT") },
];

/** `template` renders the empty model: no choice is ticked and the price summary is left out. */
const ContractDocument = ({ contract, template = false }: { contract: PublicContract; template?: boolean }) => {
  const summary = contractSummary(contract);
  const annual = contract.formula === "annuelle";
  const accepted = contract.status === "accepte";

  return (
    <article className="text-foreground">
      <h1 className="text-2xl font-extrabold sm:text-3xl">Contrat d'abonnement Wafy Immo – Agences immobilières</h1>

      <h2 className="mt-8 text-xl font-bold">Entre les soussignés</h2>
      <div className="mt-3 grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-border bg-card p-4 text-sm leading-relaxed">
          <p className="font-semibold">Le Prestataire</p>
          <p className="mt-1 text-foreground/80">
            <strong>{CONTRACT_PROVIDER.name}</strong>, {CONTRACT_PROVIDER.description}
            <br />Siège : {CONTRACT_PROVIDER.address}
            <br />{CONTRACT_PROVIDER.registration}
            <br />Représentée par {CONTRACT_PROVIDER.representative}.
          </p>
        </div>
        <div className="rounded-xl border border-border bg-card p-4 text-sm leading-relaxed" data-testid="contract-client">
          <p className="font-semibold">Le Client</p>
          <p className="mt-1 text-foreground/80">
            Raison sociale : <strong>{val(contract.company_name)}</strong> – Forme juridique : {val(contract.legal_form)}
            <br />Siège : {val(contract.address)}
            <br />RC : {val(contract.rc)} – ICE : {val(contract.ice)}
            <br />Représenté par : {val(contract.representative_name)}, en qualité de {val(contract.representative_role)}
            <br />Email : {val(contract.email)} – WhatsApp : {val(contract.whatsapp)}
          </p>
        </div>
      </div>

      <h2 className="mt-10 text-xl font-bold">Conditions particulières</h2>
      <Sections sections={CONTRACT_ARTICLES} />

      <p className="mt-6 text-sm text-foreground/80">
        Fait à Casablanca, le {accepted ? formatDateFr(contract.accepted_at) : "____ / ____ / ______"}. Signé électroniquement par les
        parties, avec le cachet de chaque société.
      </p>
      <div className="mt-3 grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-border p-4 text-sm">
          <p className="font-semibold">Pour le Prestataire</p>
          <p className="mt-1 text-foreground/80">{CONTRACT_PROVIDER.name} — {CONTRACT_PROVIDER.representative}</p>
        </div>
        <div className="rounded-xl border border-border p-4 text-sm" data-testid="contract-signature">
          <p className="font-semibold">Pour le Client</p>
          {accepted ? (
            <p className="mt-1 text-foreground/80">
              « Lu et approuvé » — <strong>{contract.accepted_name}</strong>
              <br />Accepté en ligne le {formatDateFr(contract.accepted_at)}
            </p>
          ) : (
            <p className="mt-1 text-muted-foreground">En attente d'acceptation</p>
          )}
        </div>
      </div>

      <h2 className="mt-12 text-xl font-bold break-before-page">Annexe 1 – Conditions Générales d'Utilisation de Wafy Immo</h2>
      <Sections sections={CONTRACT_CGU} />

      <h2 className="mt-12 text-xl font-bold break-before-page">Annexe 2 – Fiche de souscription</h2>
      <p className="mt-2 text-sm text-foreground/80">Prix hors taxes, TVA 20 % en sus.</p>

      <h3 className="mt-6 text-lg font-semibold">1. Abonnement</h3>
      <div className="mt-2 overflow-x-auto">
        <table className="w-full min-w-[560px] border-collapse text-sm">
          <thead>
            <tr>
              <th className="border border-border p-2 text-left" />
              {CONTRACT_PLANS.map((p) => (
                <th key={p.id} className={`border border-border p-2 text-left ${p.id === contract.plan ? "bg-primary/10 text-primary" : ""}`}>
                  {p.name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="border border-border p-2 font-medium">Choix</td>
              {CONTRACT_PLANS.map((p) => (
                <td key={p.id} className={`border border-border p-2 ${p.id === contract.plan ? "bg-primary/10" : ""}`}>
                  <span className="flex items-center gap-2">
                    <Box checked={p.id === contract.plan} />
                    {p.id === contract.plan && <span className="font-semibold text-primary">Abonnement choisi</span>}
                  </span>
                </td>
              ))}
            </tr>
            {planRows.map((r) => (
              <tr key={r.label}>
                <td className="border border-border p-2 font-medium">{r.label}</td>
                {CONTRACT_PLANS.map((p) => (
                  <td key={p.id} className={`border border-border p-2 ${p.id === contract.plan ? "bg-primary/10" : ""}`}>{r.value(p)}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <h4 className="mt-4 text-sm font-semibold">Inclus dans tous les abonnements</h4>
      <ul className="mt-1 list-disc space-y-1 pl-5 text-sm text-foreground/80">
        {CONTRACT_INCLUDED.map((i) => <li key={i}>{i}</li>)}
      </ul>

      <h3 className="mt-6 text-lg font-semibold">2. Formule</h3>
      <ul className="mt-2 space-y-2 text-sm text-foreground/80">
        <li className="flex gap-2"><Box checked={annual} /><span>Annuelle : engagement de 12 mois, dont 3 mois fermes. Remise de 20 %. Redevance réglée en une fois ou, sur accord du Prestataire, en 3 paiements au maximum.</span></li>
        <li className="flex gap-2 pl-6"><Box checked={annual && summary.installments > 1} /><span>Paiement échelonné demandé – nombre d'échéances (3 maximum) : {annual && summary.installments > 1 ? summary.installments : "—"}</span></li>
        <li className="flex gap-2"><Box checked={contract.formula === "mensuelle"} /><span>Mensuelle : sans engagement ni remise. Redevance réglée en début de chaque mois. Résiliable à tout moment, sans préavis ; tout mois commencé reste dû.</span></li>
      </ul>

      <h3 className="mt-6 text-lg font-semibold">3. Options</h3>
      <p className="mt-2 text-sm text-foreground/80">
        Options prépayées, sans abonnement. Chaque pack ou recharge est réglé une fois, à l'achat. Il doit être consommé dans les 3 mois
        suivants ; le solde non utilisé est ensuite perdu. L'activation de l'agent IA vocal est facturée une seule fois.
      </p>
      <p className="mt-2 text-sm text-foreground/80">
        L'agent IA vocal décroche les appels entrants sur WhatsApp, échange oralement avec les prospects, qualifie leurs besoins et
        enregistre leurs informations dans le CRM. Quatre langues sont incluses : darija, français, anglais et espagnol.
      </p>
      <table className="mt-3 w-full border-collapse text-sm">
        <thead>
          <tr>
            <th className="w-16 border border-border p-2 text-left">Choix</th>
            <th className="border border-border p-2 text-left">Option</th>
            <th className="border border-border p-2 text-left">Prix HT</th>
          </tr>
        </thead>
        <tbody>
          {CONTRACT_OPTIONS.map((o) => {
            const chosen = contract.options.includes(o.id);
            return (
              <tr key={o.id} className={chosen ? "bg-primary/10" : ""}>
                <td className="border border-border p-2"><Box checked={chosen} /></td>
                <td className="border border-border p-2">{o.label}</td>
                <td className="border border-border p-2">
                  {o.id === "voice_activation" ? "800 DH (offerte avec Business)" : formatMad(optionPriceMad(o, contract.plan))}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      <h3 className="mt-6 text-lg font-semibold">4. Règlement</h3>
      <p className="mt-2 flex flex-wrap gap-6 text-sm text-foreground/80">
        <span className="flex items-center gap-2"><Box checked={contract.payment_method === "virement"} />Virement</span>
        <span className="flex items-center gap-2"><Box checked={contract.payment_method === "cheque"} />Chèque</span>
      </p>

      <h3 className="mt-6 text-lg font-semibold">5. Mise en service</h3>
      <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-foreground/80">
        <li>Date d'activation souhaitée : {contract.activation_date ? formatDateFr(contract.activation_date) : "—"}</li>
        <li>Numéro(s) WhatsApp à connecter : {val(contract.whatsapp_numbers)}</li>
        <li>Contact facturation (nom, email) : {val(contract.billing_contact)}</li>
        <li>Utilisateurs à créer (nom, email) : {val(contract.users_to_create)}</li>
      </ul>

      {!template && (
      <div className="mt-6 rounded-xl border border-primary/40 bg-primary/5 p-4 text-sm" data-testid="contract-summary">
        <p className="font-semibold text-foreground">Récapitulatif de votre souscription (HT)</p>
        <ul className="mt-2 space-y-1 text-foreground/80">
          <li>
            Abonnement {CONTRACT_PLANS.find((p) => p.id === contract.plan)?.name}, formule {contract.formula} :{" "}
            <strong>{formatMad(summary.subscriptionMad)} HT / {summary.period}</strong>
            {summary.installments > 1 && ` — ${summary.installments} échéances de ${formatMad(summary.installmentMad)} HT`}
          </li>
          {summary.options.map((o) => (
            <li key={o.id}>{o.label} : <strong>{o.priceMad === 0 ? "Offerte" : `${formatMad(o.priceMad)} HT`}</strong></li>
          ))}
          {summary.options.length > 0 && <li>Total des options, réglé une fois : <strong>{formatMad(summary.optionsMad)} HT</strong></li>}
        </ul>
      </div>
      )}
    </article>
  );
};

export default ContractDocument;
