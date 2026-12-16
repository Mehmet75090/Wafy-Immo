import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import logo from "@/assets/logo.png";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { usePrivatePage } from "@/hooks/usePrivatePage";
import { supabase } from "@/integrations/supabase/client";

const ResetPassword = () => {
  usePrivatePage("Nouveau mot de passe — Wafy Immo");
  const [recovery, setRecovery] = useState(() => window.location.hash.includes("type=recovery"));
  const [password, setPassword] = useState("");
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((event) => {
      if (event === "PASSWORD_RECOVERY") setRecovery(true);
    });
    return () => data.subscription.unsubscribe();
  }, []);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    const { error } = await supabase.auth.updateUser({ password });
    setBusy(false);
    if (error) setError(error.message);
    else setDone(true);
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4 py-10" data-no-translate>
      <div className="w-full max-w-sm rounded-2xl border border-border bg-card p-6 shadow-sm">
        <img src={logo} alt="Wafy Immo" className="h-9 w-auto" />
        <h1 className="mt-5 text-xl font-bold text-foreground">Nouveau mot de passe</h1>
        {done ? (
          <div className="mt-4 space-y-4 text-sm text-foreground">
            <p role="status">Votre mot de passe est modifié.</p>
            <Button asChild className="w-full"><Link to="/admin/contrats">Ouvrir l'espace contrats</Link></Button>
          </div>
        ) : recovery ? (
          <form onSubmit={submit} className="mt-4 space-y-3">
            <div className="space-y-1.5">
              <Label htmlFor="new-password">Nouveau mot de passe</Label>
              <Input id="new-password" type="password" required minLength={8} autoComplete="new-password" value={password} onChange={(e) => setPassword(e.target.value)} />
            </div>
            {error && <p className="text-sm text-destructive" role="alert">{error}</p>}
            <Button type="submit" className="w-full" disabled={busy}>Enregistrer</Button>
          </form>
        ) : (
          <p className="mt-4 text-sm text-muted-foreground">
            Ce lien n'est plus valide. Demandez un nouveau lien depuis « Mot de passe oublié ? » dans l'espace contrats.
          </p>
        )}
      </div>
    </div>
  );
};

export default ResetPassword;
