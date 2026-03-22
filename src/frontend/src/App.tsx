import { Toaster } from "@/components/ui/sonner";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";
import { Header } from "./components/layout/Header";
import { type Page, Sidebar } from "./components/layout/Sidebar";
import { useAllFormulas, useBookmarks } from "./hooks/useQueries";
import { CalculationsPage } from "./pages/Calculations";
import { Dashboard } from "./pages/Dashboard";
import { DesignPage } from "./pages/Design";
import { ReferencePage } from "./pages/Reference";

const qc = new QueryClient({
  defaultOptions: { queries: { retry: 1, staleTime: 1000 * 60 } },
});

const PAGE_TITLES: Record<Page, string> = {
  dashboard: "Dashboard",
  design: "Design / Unit Converters",
  calculations: "Calculations / Calculators",
  reference: "Reference / Formulas",
};

function AppInner() {
  const [currentPage, setCurrentPage] = useState<Page>("dashboard");
  const [searchQuery, setSearchQuery] = useState("");
  const { data: formulas = [] } = useAllFormulas();
  const { bookmarks } = useBookmarks();

  const handleNavigate = (page: Page) => {
    setCurrentPage(page);
    setSearchQuery("");
  };

  return (
    <div className="flex min-h-screen bg-background">
      <Sidebar
        currentPage={currentPage}
        onNavigate={handleNavigate}
        bookmarkCount={bookmarks.length}
      />

      <div className="flex flex-col flex-1 min-w-0 lg:pt-0 pt-14">
        <Header
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          bookmarkCount={bookmarks.length}
          pageTitle={PAGE_TITLES[currentPage]}
        />

        <main className="flex-1 overflow-auto">
          {currentPage === "dashboard" && (
            <Dashboard
              onNavigate={handleNavigate}
              formulas={formulas}
              bookmarkCount={bookmarks.length}
              searchQuery={searchQuery}
            />
          )}
          {currentPage === "design" && <DesignPage />}
          {currentPage === "calculations" && <CalculationsPage />}
          {currentPage === "reference" && <ReferencePage />}
        </main>

        <footer className="border-t border-border px-6 py-3 text-xs text-muted-foreground text-center">
          CivilMate © {new Date().getFullYear()} | Professional Engineering
          Toolkit &mdash;{" "}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-teal transition-colors"
          >
            Built with caffeine.ai
          </a>
        </footer>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={qc}>
      <AppInner />
      <Toaster />
    </QueryClientProvider>
  );
}
