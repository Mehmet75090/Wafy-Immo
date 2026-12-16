import { useState } from "react";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  CONTRACT_OPTIONS,
  CONTRACT_PLANS,
  MAX_INSTALLMENTS,
  annualPriceMad,
  contractSummary,
  formatMad,
  optionPriceMad,
  type ContractRow,
} from "@/data/agentContract";

export type ContractInput = Pick<
  ContractRow,
  | "company_name" | "legal_form" | "address" | "rc" | "ice" | "representative_name" | "representative_role" | "email" | "whatsapp"
  | "plan" | "formula" | "installments" | "options" | "payment_method" | "activation_date" | "whatsapp_numbers" | "billing_contact"
  | "users_to_create"
>;

export const EMPTY_CONTRACT: ContractInput = {
  company_name: "", legal_form: "", address: "", rc: "", ice: "", representative_name: "", representative_role: "", email: "",
  whatsapp: "", plan: "starter", formula: "annuelle", installments: 1, options: [], payment_method: "virement", activation_date: null,
  whatsapp_numbers: "", billing_contact: "", users_to_create: "",
};

const selectClass = "flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

interface Props {
  initial: ContractInput;
  saving: boolean;
  error?: string;
  onSubmit: (value: ContractInput) => void;
  onCancel: () => void;
}

const ContractForm = ({ initial, saving, error, onSubmit, onCancel }: Props) => {
  const [v, setV] = useState<ContractInput>(initial);
  const set = <K extends keyof ContractInput>(key: K, value: ContractInput[K]) => setV((prev) => ({ ...prev, [key]: value }));
  const summary = contractSummary(v);

  const text = (key: keyof ContractInput, label: string, props: React.InputHTMLAttributes<HTMLInputElement> = {}) => (
    <div className="space-y-1.5">
      <Label htmlFor={`c-${key}`}>{label}</Label>
      <Input id={`c-${key}`} value={(v[key] as string) ?? ""} maxLength={200} onChange={(e) => set(key, e.target.value as never)} {...props} />
    </div>
  );

  return (
    <form
      className="space-y-6"
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit({ ...v, company_name: v.company_name.trim(), installments: summary.installments });
      }}
    >
      <fieldset className="space-y-3">
        <legend className="text-sm font-semibold text-foreground">Le Client</legend>
        <div className="grid gap-3 sm:grid-cols-2">
          {text("company_name", "Raison sociale", { required: true })}
          {text("legal_form", "Forme juridique")}
          <div className="sm:col-span-2">{text("address", "Siège")}</div>
          {text("rc", "RC")}
          {text("ice", "ICE")}
          {text("representative_name", "Représenté par")}
          {text("representative_role", "En qualité de")}
          {text("email", "Email", { type: "email" })}
          {text("whatsapp", "WhatsApp")}
        </div>
      </fieldset>

      <fieldset className="space-y-3">
        <legend className="text-sm font-semibold text-foreground">Abonnement et formule</legend>
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="space-y-1.5">
            <Label htmlFor="c-plan">Abonnement</Label>
            <select id="c-plan" className={selectClass} value={v.plan} onChange={(e) => set("plan", e.target.value)}>
              {CONTRACT_PLANS.map((p) => (
                <option key={p.id} value={p.id}>{p.name} — {formatMad(p.monthlyMad)}/mois ou {formatMad(annualPriceMad(p))}/an</option>
              ))}
            </select>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="c-formula">Formule</Label>
            <select id="c-formula" className={selectClass} value={v.formula} onChange={(e) => set("formula", e.target.value)}>
              <option value="annuelle">Annuelle (−20 %)</option>
              <option value="mensuelle">Mensuelle</option>
            </select>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="c-installments">Échéances</Label>
            <select
              id="c-installments"
              className={selectClass}
              value={summary.installments}
              disabled={v.formula !== "annuelle"}
              onChange={(e) => set("installments", Number(e.target.value))}
            >
              {Array.from({ length: MAX_INSTALLMENTS }, (_, i) => i + 1).map((n) => (
                <option key={n} value={n}>{n === 1 ? "En une fois" : `${n} paiements`}</option>
              ))}
            </select>
          </div>
        </div>
      </fieldset>

      <fieldset className="space-y-2">
        <legend className="text-sm font-semibold text-foreground">Options</legend>
        {CONTRACT_OPTIONS.map((o) => {
          const price = optionPriceMad(o, v.plan);
          return (
            <div key={o.id} className="flex items-center gap-3">
              <Checkbox
                id={`opt-${o.id}`}
                checked={v.options.includes(o.id)}
                onCheckedChange={(c) => set("options", c === true ? [...v.options, o.id] : v.options.filter((x) => x !== o.id))}
              />
              <Label htmlFor={`opt-${o.id}`} className="text-sm font-normal">
                {o.label} — {price === 0 ? "offerte" : `${formatMad(price)} HT`}
              </Label>
            </div>
          );
        })}
      </fieldset>

      <fieldset className="space-y-3">
        <legend className="text-sm font-semibold text-foreground">Règlement et mise en service</legend>
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label htmlFor="c-payment">Règlement</Label>
            <select id="c-payment" className={selectClass} value={v.payment_method} onChange={(e) => set("payment_method", e.target.value)}>
              <option value="virement">Virement</option>
              <option value="cheque">Chèque</option>
            </select>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="c-activation">Date d'activation souhaitée</Label>
            <Input id="c-activation" type="date" value={v.activation_date ?? ""} onChange={(e) => set("activation_date", e.target.value || null)} />
          </div>
          {text("whatsapp_numbers", "Numéro(s) WhatsApp à connecter")}
          {text("billing_contact", "Contact facturation (nom, email)")}
          <div className="space-y-1.5 sm:col-span-2">
            <Label htmlFor="c-users">Utilisateurs à créer (nom, email)</Label>
            <Textarea id="c-users" rows={2} maxLength={1000} value={v.users_to_create} onChange={(e) => set("users_to_create", e.target.value)} />
          </div>
        </div>
      </fieldset>

      <p className="rounded-lg bg-primary/5 p-3 text-sm text-foreground" data-testid="form-summary">
        Abonnement : <strong>{formatMad(summary.subscriptionMad)} HT / {summary.period}</strong>
        {summary.installments > 1 && ` (${summary.installments} × ${formatMad(summary.installmentMad)})`}
        {summary.options.length > 0 && <> · Options : <strong>{formatMad(summary.optionsMad)} HT</strong></>}
      </p>

      {error && <p className="text-sm text-destructive" role="alert">{error}</p>}
      <div className="flex justify-end gap-2">
        <Button type="button" variant="outline" onClick={onCancel}>Annuler</Button>
        <Button type="submit" disabled={saving}>
          {saving && <Loader2 className="h-4 w-4 animate-spin" />}Enregistrer le contrat
        </Button>
      </div>
    </form>
  );
};

export default ContractForm;
