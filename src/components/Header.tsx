import { Link, useLocation } from "react-router-dom";
import logo from "@/assets/logo.png";
import { cn } from "@/lib/utils";
import { AGENT_SIGNUP_URL, AGENT_LOGIN_URL } from "@/data/agentAccess";
import LanguageSelector from "@/components/LanguageSelector";
import { useLanguage } from "@/contexts/LanguageContext";

const Header = () => {
  const { pathname } = useLocation();
  const { t } = useLanguage();
  const isPromoteur = pathname === "/promoteur-immobilier";
  const anchorPrefix = pathname === "/" || isPromoteur ? "" : "/";
  const profession = isPromoteur ? t("promoteur") : t("agent");
  const professions = [
    { label: t("agent"), short: t("agentShort"), path: "/" },
    { label: t("promoteur"), short: t("promoteurShort"), path: "/promoteur-immobilier" },
  ];

  return (
    <header data-no-translate className="fixed top-0 left-0 right-0 z-50 bg-card/95 backdrop-blur-md border-b border-border">
      <nav className="max-w-screen-2xl mx-auto flex flex-wrap lg:flex-nowrap items-center justify-between gap-2 lg:gap-4 px-3 sm:px-6 md:px-8 py-3 sm:py-4">
        <Link to="/" className="flex flex-col items-center shrink-0">
          <img src={logo} alt="Wafy Immo" className="h-8 sm:h-10 md:h-11" />
          <span className="text-[9px] sm:text-[10px] font-semibold tracking-[0.18em] text-muted-foreground uppercase -mt-1">{profession}</span>
        </Link>
        <div className="flex items-center gap-2.5 sm:gap-4 xl:gap-5 2xl:gap-6">
          {[
            { label: t("dailyLife"), href: "#problem" },
            { label: t("howItWorks"), href: "#how-it-works" },
            { label: t("features"), href: "#features" },
            { label: t("pricing"), href: "#pricing" },
          ].map(({ label, href }) => (
            <a
              key={href}
              href={`${anchorPrefix}${href}`}
              className={cn(
                "text-sm font-medium text-foreground/70 hover:text-foreground transition-colors whitespace-nowrap",
                href === "#how-it-works" ? "hidden 2xl:inline-block" : "hidden xl:inline-block",
              )}
            >
              {label}
            </a>
          ))}
          <div className="hidden xl:block h-4 w-px bg-border" aria-hidden="true" />
          <div className="flex items-center rounded-full border border-border bg-muted/60 p-0.5 sm:p-1" role="group" aria-label={t("chooseProfile")}>
            {professions.map(({ label, short, path }) => {
              const active = profession === label;
              return (
                <Link
                  key={path}
                  to={path}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "rounded-full px-2.5 py-1 sm:px-4 sm:py-1.5 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap",
                    active
                      ? "bg-primary text-primary-foreground shadow-sm"
                      : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  <span>{short}</span>
                </Link>
              );
            })}
          </div>
        </div>
        <div className="flex w-full shrink-0 items-center justify-center gap-3 lg:w-auto sm:gap-4">
          <div className="flex items-center gap-2 text-sm font-semibold sm:gap-2.5">
            <a href={AGENT_SIGNUP_URL} className="whitespace-nowrap text-primary hover:underline">
              {t("createAccount")}
            </a>
            <span className="text-muted-foreground" aria-hidden="true">|</span>
            <a href={AGENT_LOGIN_URL} className="whitespace-nowrap text-foreground/80 hover:text-primary">
              {t("existingClient")}
            </a>
          </div>
          <LanguageSelector />
        </div>
      </nav>
    </header>
  );
};

export default Header;
