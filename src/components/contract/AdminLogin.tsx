import { useState } from "react";
import { LovableMark } from "@lovable.dev/cloud-auth-js/react";
import { Loader2 } from "lucide-react";
import logo from "@/assets/logo.png";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { lovable } from "@/integrations/lovable/index";
import { supabase } from "@/integrations/supabase/client";

export const POST_LOGIN_PATH_KEY = "wafy-post-login-path";

type Mode = "signin" | "signup" | "forgot";

const GoogleLogo = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" aria-hidden="true" style={{ width: 18, height: 18 }}>
    <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z" />
    <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z" />
    <path fill="#FBBC05" d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z" />
    <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z" />
  </svg>
);

const AdminLogin = () => {
  const [mode, setMode] = useState<Mode>("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const oauth = async (provider: "google" | "lovable") => {
    setError("");
    sessionStorage.setItem(POST_LOGIN_PATH_KEY, "/admin/contrats");
    const result = await lovable.auth.signInWithOAuth(provider, { redirect_uri: window.location.origin });
    if (result.error) setError("La connexion n'a pas abouti. Réessayez.");
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError("");
    setNotice("");
    try {
      if (mode === "signin") {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) setError("E-mail ou mot de passe incorrect, ou adresse non confirmée.");
      } else if (mode === "signup") {
        sessionStorage.setItem(POST_LOGIN_PATH_KEY, "/admin/contrats");
        const { error } = await supabase.auth.signUp({ email, password, options: { emailRedirectTo: window.location.origin } });
        if (error) setError(error.message);
        else setNotice("Compte créé. Ouvrez le lien reçu par e-mail pour confirmer votre adresse, puis connectez-vous.");
      } else {
        const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: `${window.location.origin}/reset-password` });
        if (error) setError(error.message);
        else setNotice("Si un compte existe pour cette adresse, un lien de réinitialisation vient d'être envoyé.");
      }
    } finally {
      setBusy(false);
    }
  };

  const title = mode === "signin" ? "Espace contrats" : mode === "signup" ? "Créer mon accès" : "Mot de passe oublié";

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4 py-10" data-no-translate>
      <div className="w-full max-w-sm rounded-2xl border border-border bg-card p-6 shadow-sm">
        <img src={logo} alt="Wafy Immo" className="h-9 w-auto" />
        <h1 className="mt-5 text-xl font-bold text-foreground">{title}</h1>
        <p className="mt-1 text-sm text-muted-foreground">Accès réservé à l'équipe Wafy Immo.</p>

        {mode !== "forgot" && (
          <div className="mt-5 space-y-2">
            <Button
              type="button"
              variant="outline"
              className="h-10 w-full gap-2.5 border-[#747775] bg-[#FFFFFF] px-3 text-sm font-medium text-[#1F1F1F] hover:bg-[#FFFFFF] hover:text-[#1F1F1F]"
              onClick={() => oauth("google")}
            >
              <GoogleLogo />
              Continuer avec Google
            </Button>
            <Button type="button" variant="outline" className="h-10 w-full gap-2.5 text-sm font-medium" onClick={() => oauth("lovable")}>
              <LovableMark className="h-[18px] w-[18px]" />
              Continuer avec Lovable
            </Button>
            <p className="py-1 text-center text-xs text-muted-foreground">ou</p>
          </div>
        )}

        <form onSubmit={submit} className={mode === "forgot" ? "mt-5 space-y-3" : "space-y-3"}>
          <div className="space-y-1.5">
            <Label htmlFor="admin-email">E-mail</Label>
            <Input id="admin-email" type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          {mode !== "forgot" && (
            <div className="space-y-1.5">
              <Label htmlFor="admin-password">Mot de passe</Label>
              <Input
                id="admin-password"
                type="password"
                required
                minLength={8}
                autoComplete={mode === "signin" ? "current-password" : "new-password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          )}
          {error && <p className="text-sm text-destructive" role="alert">{error}</p>}
          {notice && <p className="text-sm text-foreground" role="status">{notice}</p>}
          <Button type="submit" className="w-full" disabled={busy}>
            {busy && <Loader2 className="h-4 w-4 animate-spin" />}
            {mode === "signin" ? "Se connecter" : mode === "signup" ? "Créer mon accès" : "Recevoir le lien"}
          </Button>
        </form>

        <div className="mt-4 flex flex-wrap justify-between gap-2 text-sm">
          {mode === "signin" ? (
            <>
              <button type="button" className="text-primary hover:underline" onClick={() => setMode("signup")}>Créer mon accès</button>
              <button type="button" className="text-muted-foreground hover:underline" onClick={() => setMode("forgot")}>Mot de passe oublié ?</button>
            </>
          ) : (
            <button type="button" className="text-primary hover:underline" onClick={() => setMode("signin")}>Retour à la connexion</button>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
