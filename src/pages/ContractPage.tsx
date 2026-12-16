import { useState } from "react";
import { useParams } from "react-router-dom";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { CheckCircle2, Loader2, Printer } from "lucide-react";
import logo from "@/assets/logo.png";
import ContractDocument from "@/components/contract/ContractDocument";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { formatDateFr, type PublicContract } from "@/data/agentContract";
import { usePrivatePage } from "@/hooks/usePrivatePage";
import { supabase } from "@/integrations/supabase/client";

const TOKEN_PATTERN = /^[0-9a-f]{64}$/;

const Shell = ({ children }: { children: React.ReactNode }) => (
  <div className="min-h-screen bg-background" data-no-translate>
    <header className="border-b border-border bg-card print:hidden">
      <div className="mx-auto flex max-w-4xl items-center gap-3 px-4 py-4">
        <img src={logo} alt="Wafy Immo" className="h-9 w-auto" />
        <span className="text-sm text-muted-foreground">Document confidentiel</span>
      </div>
    </header>
    <main className="mx-auto max-w-4xl px-4 py-8 sm:py-12">{children}</main>
  </div>
);

const Unavailable = () => (
  <Shell>
    <h1 className="text-2xl font-bold text-foreground">Contrat introuvable</h1>
    <p className="mt-3 text-muted-foreground">
      Ce lien n'est pas valide ou n'est plus disponible. Vérifiez l'adresse reçue ou demandez un nouveau lien à votre contact Wafy Immo.
    </p>
  </Shell>
);

const ContractPage = () => {
  const { token = "" } = useParams();
  const validToken = TOKEN_PATTERN.test(token);
  const queryClient = useQueryClient();
  const [signerName, setSignerName] = useState("");
  const [agreed, setAgreed] = useState(false);
  usePrivatePage("Contrat d'abonnement — Wafy Immo");

  const { data: contract, isLoading, isError } = useQuery({
    queryKey: ["contract", token],
    enabled: validToken,
    queryFn: async () => {
      const { data, error } = await supabase.rpc("get_contract_by_token", { _token: token });
      if (error) throw error;
      return data as unknown as PublicContract | null;
    },
  });

  const accept = useMutation({
    mutationFn: async () => {
      const { data, error } = await supabase.rpc("accept_contract", { _token: token, _signer_name: signerName.trim() });
      if (error) throw error;
      return data as unknown as PublicContract;
    },
    onSuccess: (data) => queryClient.setQueryData(["contract", token], data),
    onError: () => queryClient.invalidateQueries({ queryKey: ["contract", token] }),
  });

  if (!validToken) return <Unavailable />;
  if (isLoading)
    return (
      <Shell>
        <p className="flex items-center gap-2 text-muted-foreground"><Loader2 className="h-4 w-4 animate-spin" />Chargement du contrat…</p>
      </Shell>
    );
  if (isError)
    return (
      <Shell>
        <h1 className="text-2xl font-bold text-foreground">Le contrat n'a pas pu être chargé</h1>
        <p className="mt-3 text-muted-foreground">Vérifiez votre connexion puis rechargez la page.</p>
      </Shell>
    );
  if (!contract) return <Unavailable />;

  const accepted = contract.status === "accepte";
  const canSubmit = agreed && signerName.trim().length >= 2 && !accept.isPending;

  return (
    <Shell>
      {accepted && (
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-primary/40 bg-primary/5 p-4 print:hidden" role="status">
          <p className="flex items-center gap-2 text-sm font-medium text-foreground">
            <CheckCircle2 className="h-5 w-5 text-primary" />
            Contrat accepté le {formatDateFr(contract.accepted_at)} par {contract.accepted_name}.
          </p>
          <Button variant="outline" size="sm" onClick={() => window.print()}>
            <Printer className="h-4 w-4" />Imprimer ou enregistrer en PDF
          </Button>
        </div>
      )}

      <ContractDocument contract={contract} />

      {!accepted && (
        <form
          className="mt-10 rounded-2xl border border-border bg-card p-5 shadow-sm print:hidden sm:p-6"
          onSubmit={(e) => {
            e.preventDefault();
            if (canSubmit) accept.mutate();
          }}
        >
          <h2 className="text-xl font-bold text-foreground">Accepter le contrat</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Votre acceptation est enregistrée avec la date et l'heure. Elle vaut « Bon pour accord » pour {contract.company_name}.
          </p>
          <div className="mt-4 max-w-md space-y-2">
            <Label htmlFor="signer-name">Nom et prénom du signataire</Label>
            <Input id="signer-name" value={signerName} maxLength={120} autoComplete="name" onChange={(e) => setSignerName(e.target.value)} />
          </div>
          <div className="mt-4 flex items-start gap-3">
            <Checkbox id="agree" checked={agreed} onCheckedChange={(v) => setAgreed(v === true)} className="mt-0.5" />
            <Label htmlFor="agree" className="text-sm font-normal leading-relaxed">
              Lu et approuvé. Je déclare disposer du pouvoir d'engager {contract.company_name} et j'accepte le contrat, ses conditions
              générales d'utilisation et la fiche de souscription.
            </Label>
          </div>
          {accept.isError && (
            <p className="mt-3 text-sm text-destructive" role="alert">
              L'acceptation n'a pas pu être enregistrée. Rechargez la page puis réessayez.
            </p>
          )}
          <Button type="submit" variant="hero" size="lg" className="mt-5" disabled={!canSubmit}>
            {accept.isPending && <Loader2 className="h-4 w-4 animate-spin" />}
            Signer et accepter le contrat
          </Button>
        </form>
      )}
    </Shell>
  );
};

export default ContractPage;
