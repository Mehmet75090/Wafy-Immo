import { useEffect, useState } from "react";
import type { Session } from "@supabase/supabase-js";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Copy, ExternalLink, FileText, Loader2, LogOut, MessageCircle, Pencil, Plus, Trash2 } from "lucide-react";
import logo from "@/assets/logo.png";
import AdminLogin from "@/components/contract/AdminLogin";
import ContractDocument from "@/components/contract/ContractDocument";
import ContractForm, { EMPTY_CONTRACT, type ContractInput } from "@/components/contract/ContractForm";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import {
  BLANK_CONTRACT,
  contractLink,
  contractSummary,
  contractWhatsappMessage,
  contractWhatsappUrl,
  formatDateFr,
  formatMad,
  getPlan,
  type ContractRow,
} from "@/data/agentContract";
import { usePrivatePage } from "@/hooks/usePrivatePage";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";

const PAGE_SIZE = 200;

const AdminContracts = () => {
  usePrivatePage("Espace contrats — Wafy Immo");
  const queryClient = useQueryClient();
  const [session, setSession] = useState<Session | null | undefined>(undefined);
  const [editing, setEditing] = useState<ContractRow | "new" | null>(null);
  const [showTemplate, setShowTemplate] = useState(false);

  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((_event, s) => setSession(s));
    supabase.auth.getSession().then(({ data }) => setSession(data.session));
    return () => data.subscription.unsubscribe();
  }, []);

  const userId = session?.user.id;

  const admin = useQuery({
    queryKey: ["is-admin", userId],
    enabled: Boolean(userId),
    queryFn: async () => {
      const { data, error } = await supabase.rpc("claim_admin");
      if (error) throw error;
      return data === true;
    },
  });

  const contracts = useQuery({
    queryKey: ["contracts", userId],
    enabled: admin.data === true,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("contracts")
        .select("*")
        .order("created_at", { ascending: false })
        .order("id")
        .limit(PAGE_SIZE);
      if (error) throw error;
      return data;
    },
  });

  const save = useMutation({
    mutationFn: async (value: ContractInput) => {
      const query =
        editing && editing !== "new"
          ? supabase.from("contracts").update(value).eq("id", editing.id).select().single()
          : supabase.from("contracts").insert(value).select().single();
      const { data, error } = await query;
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      setEditing(null);
      toast.success("Contrat enregistré");
      queryClient.invalidateQueries({ queryKey: ["contracts"] });
    },
  });

  const remove = useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase.from("contracts").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      toast.success("Contrat supprimé");
      queryClient.invalidateQueries({ queryKey: ["contracts"] });
    },
    onError: () => toast.error("Le contrat n'a pas pu être supprimé"),
  });

  const copy = async (token: string) => {
    try {
      await navigator.clipboard.writeText(contractLink(token));
      toast.success("Lien secret copié");
    } catch {
      toast.error("Copie impossible : ouvrez le contrat et copiez l'adresse.");
    }
  };

  if (session === undefined)
    return <div className="flex min-h-screen items-center justify-center"><Loader2 className="h-5 w-5 animate-spin text-muted-foreground" /></div>;
  if (!session) return <AdminLogin />;

  const signOut = () => supabase.auth.signOut();

  return (
    <div className="min-h-screen bg-background" data-no-translate>
      <header className="border-b border-border bg-card">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4">
          <div className="flex items-center gap-3">
            <img src={logo} alt="Wafy Immo" className="h-9 w-auto" />
            <span className="text-sm font-semibold text-foreground">Espace contrats</span>
          </div>
          <div className="flex items-center gap-3 text-sm text-muted-foreground">
            <span className="hidden sm:inline">{session.user.email}</span>
            <Button variant="outline" size="sm" onClick={signOut}><LogOut className="h-4 w-4" />Se déconnecter</Button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-8">
        {admin.isLoading ? (
          <p className="flex items-center gap-2 text-muted-foreground"><Loader2 className="h-4 w-4 animate-spin" />Vérification de votre accès…</p>
        ) : admin.isError ? (
          <p className="text-destructive" role="alert">Votre accès n'a pas pu être vérifié. Rechargez la page.</p>
        ) : !admin.data ? (
          <div className="max-w-lg">
            <h1 className="text-2xl font-bold text-foreground">Accès non autorisé</h1>
            <p className="mt-2 text-muted-foreground">
              Le compte {session.user.email} n'est pas autorisé à préparer des contrats. Connectez-vous avec l'adresse de l'administrateur.
            </p>
          </div>
        ) : (
          <>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h1 className="text-2xl font-bold text-foreground">Contrats d'abonnement</h1>
                <p className="mt-1 text-sm text-muted-foreground">Préparez un contrat, puis envoyez son lien secret au client par WhatsApp.</p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button variant="outline" onClick={() => setShowTemplate(true)}><FileText className="h-4 w-4" />Voir le modèle du contrat</Button>
                <Button onClick={() => { save.reset(); setEditing("new"); }}><Plus className="h-4 w-4" />Nouveau contrat</Button>
              </div>
            </div>

            {contracts.isLoading ? (
              <p className="mt-8 flex items-center gap-2 text-muted-foreground"><Loader2 className="h-4 w-4 animate-spin" />Chargement…</p>
            ) : contracts.isError ? (
              <p className="mt-8 text-destructive" role="alert">Les contrats n'ont pas pu être chargés.</p>
            ) : contracts.data.length === 0 ? (
              <p className="mt-8 rounded-xl border border-dashed border-border p-8 text-center text-muted-foreground">
                Aucun contrat pour le moment. Créez le premier avec « Nouveau contrat ».
              </p>
            ) : (
              <ul className="mt-6 space-y-3">
                {contracts.data.map((c) => {
                  const s = contractSummary(c);
                  const accepted = c.status === "accepte";
                  return (
                    <li key={c.id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-card p-4">
                      <div className="min-w-0">
                        <p className="truncate font-semibold text-foreground">{c.company_name}</p>
                        <p className="text-sm text-muted-foreground">
                          {getPlan(c.plan).name} · formule {c.formula} · {formatMad(s.subscriptionMad)} HT/{s.period} · créé le {formatDateFr(c.created_at)}
                        </p>
                        <p className={`mt-1 text-sm font-medium ${accepted ? "text-primary" : "text-muted-foreground"}`}>
                          {accepted ? `Accepté le ${formatDateFr(c.accepted_at)} par ${c.accepted_name}` : "En attente d'acceptation"}
                        </p>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {!accepted && (
                          <Button size="sm" asChild>
                            <a href={contractWhatsappUrl(c)} target="_blank" rel="noopener noreferrer"><MessageCircle className="h-4 w-4" />Envoyer par WhatsApp</a>
                          </Button>
                        )}
                        <Button variant="outline" size="sm" onClick={() => copy(c.token)}><Copy className="h-4 w-4" />Copier le lien</Button>
                        <Button variant="outline" size="sm" asChild>
                          <a href={`/contrat/${c.token}`} target="_blank" rel="noopener noreferrer"><ExternalLink className="h-4 w-4" />Ouvrir</a>
                        </Button>
                        {!accepted && (
                          <>
                            <Button variant="outline" size="sm" onClick={() => { save.reset(); setEditing(c); }}><Pencil className="h-4 w-4" />Modifier</Button>
                            <Button
                              variant="outline"
                              size="sm"
                              aria-label={`Supprimer le contrat ${c.company_name}`}
                              onClick={() => window.confirm(`Supprimer le contrat de ${c.company_name} ? Son lien ne fonctionnera plus.`) && remove.mutate(c.id)}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
            {contracts.data?.length === PAGE_SIZE && (
              <p className="mt-4 text-sm text-muted-foreground">Seuls les {PAGE_SIZE} contrats les plus récents sont affichés.</p>
            )}
          </>
        )}
      </main>

      <Dialog open={showTemplate} onOpenChange={setShowTemplate}>
        <DialogContent className="max-h-[90vh] max-w-4xl overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Modèle du contrat</DialogTitle>
            <DialogDescription>
              Voici le contrat tel que le client le recevra, avant remplissage. Les tirets « — » et les cases vides sont complétés avec les
              informations saisies dans « Nouveau contrat ».
            </DialogDescription>
          </DialogHeader>
          <ol className="grid gap-3 text-sm sm:grid-cols-3">
            {[
              ["Vous préparez", "Avec « Nouveau contrat », vous saisissez le client, l'abonnement, la formule et les options."],
              ["Vous envoyez", "« Envoyer par WhatsApp » ouvre la conversation du client avec le lien secret déjà écrit."],
              ["Le client accepte", "Il lit le contrat rempli, saisit son nom et l'accepte en ligne. Le statut passe à « Accepté »."],
            ].map(([title, text], i) => (
              <li key={title} className="rounded-xl border border-border bg-muted/40 p-3">
                <p className="font-semibold text-foreground">{i + 1}. {title}</p>
                <p className="mt-1 text-muted-foreground">{text}</p>
              </li>
            ))}
          </ol>
          <div className="rounded-xl border border-border p-3 text-sm">
            <p className="font-semibold text-foreground">Message WhatsApp envoyé au client</p>
            <p className="mt-1 text-muted-foreground" data-testid="whatsapp-template">
              {contractWhatsappMessage(
                { company_name: "[raison sociale du client]", representative_name: "[nom du représentant]" },
                contractLink("…"),
              )}
            </p>
          </div>
          <div className="rounded-xl border border-dashed border-border p-4 sm:p-6" data-testid="contract-template">
            <ContractDocument contract={BLANK_CONTRACT} template />
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={editing !== null} onOpenChange={(open) => !open && setEditing(null)}>
        <DialogContent className="max-h-[90vh] max-w-3xl overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editing === "new" ? "Nouveau contrat" : "Modifier le contrat"}</DialogTitle>
            <DialogDescription>Ces informations préremplissent le contrat que le client lira et acceptera.</DialogDescription>
          </DialogHeader>
          {editing !== null && (
            <ContractForm
              initial={editing === "new" ? EMPTY_CONTRACT : { ...EMPTY_CONTRACT, ...Object.fromEntries(Object.keys(EMPTY_CONTRACT).map((k) => [k, editing[k as keyof ContractRow]])) } as ContractInput}
              saving={save.isPending}
              error={save.isError ? "Le contrat n'a pas pu être enregistré. Vérifiez votre accès puis réessayez." : undefined}
              onSubmit={(value) => save.mutate(value)}
              onCancel={() => setEditing(null)}
            />
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AdminContracts;
