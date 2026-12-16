import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index.tsx";
import MetierPage from "./pages/MetierPage.tsx";
import PackDecouverte from "./pages/PackDecouverte.tsx";
import MentionsLegales from "./pages/MentionsLegales.tsx";
import APropos from "./pages/APropos.tsx";
import Blog from "./pages/Blog.tsx";
import BlogPost from "./pages/BlogPost.tsx";
import SeoLandingPage from "./pages/SeoLandingPage.tsx";
import { SEO_PAGES } from "./data/seoPages";
import ContractPage from "./pages/ContractPage.tsx";
import AdminContracts from "./pages/AdminContracts.tsx";
import ResetPassword from "./pages/ResetPassword.tsx";
import PostLoginRedirect from "./components/contract/PostLoginRedirect";
import NotFound from "./pages/NotFound.tsx";
import { CurrencyProvider } from "./contexts/CurrencyContext";
import { LanguageProvider } from "./contexts/LanguageContext";
import SiteTranslator from "./components/SiteTranslator";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <CurrencyProvider>
        <LanguageProvider>
        <SiteTranslator />
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <PostLoginRedirect />
          <Routes>
            <Route path="/" element={<MetierPage metier="agent" />} />
            <Route path="/promoteur-immobilier" element={<Index />} />
            <Route path="/agent-immobilier" element={<Navigate to="/" replace />} />
            <Route path="/pack-decouverte" element={<PackDecouverte />} />
            <Route path="/a-propos" element={<APropos />} />
            <Route path="/mentions-legales" element={<MentionsLegales />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:slug" element={<BlogPost />} />
            <Route path="/contrat/:token" element={<ContractPage />} />
            <Route path="/admin/contrats" element={<AdminContracts />} />
            <Route path="/reset-password" element={<ResetPassword />} />
            {SEO_PAGES.map((p) => (
              <Route key={p.slug} path={`/${p.slug}`} element={<SeoLandingPage page={p} />} />
            ))}
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
        </LanguageProvider>
      </CurrencyProvider>
    </TooltipProvider>
  </QueryClientProvider>
);


export default App;
