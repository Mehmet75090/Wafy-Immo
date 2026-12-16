import { Check, ChevronDown, Globe } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { LANGUAGES, useLanguage } from "@/contexts/LanguageContext";
import { cn } from "@/lib/utils";

const LanguageSelector = () => {
  const { language, setLanguage, t } = useLanguage();
  const current = LANGUAGES.find(({ code }) => code === language) ?? LANGUAGES[0];

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <button
          type="button"
          className="flex shrink-0 items-center gap-1.5 rounded-xl border border-primary/60 bg-card px-2.5 py-2 text-xs font-medium text-primary shadow-sm outline-none transition-colors hover:bg-accent focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 sm:gap-2 sm:px-3.5 sm:text-sm"
          aria-label={`${t("chooseLanguage")} : ${current.nativeName}`}
          data-no-translate
        >
          <Globe className="h-4 w-4" aria-hidden="true" />
          <span className="sm:hidden">{current.code.toUpperCase()}</span>
          <span className="hidden sm:inline">{current.nativeName}</span>
          <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </DropdownMenuTrigger>
      <DropdownMenuContent data-no-translate align="end" sideOffset={8} className="w-56 rounded-2xl border-border p-2 shadow-xl">
        {LANGUAGES.map(({ code, nativeName }) => {
          const active = language === code;
          return (
            <DropdownMenuItem
              key={code}
              onSelect={() => setLanguage(code)}
              className={cn(
                "cursor-pointer gap-3 rounded-lg px-3 py-2.5",
                active && "bg-accent font-semibold text-primary focus:text-primary",
              )}
              aria-checked={active}
              role="menuitemradio"
            >
              <Globe className={cn("h-4 w-4", active ? "text-primary" : "text-muted-foreground")} aria-hidden="true" />
              <span>{nativeName}</span>
              {active && <Check className="ml-auto h-4 w-4 text-primary" aria-hidden="true" />}
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default LanguageSelector;
