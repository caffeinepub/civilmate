import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ChevronDown, ChevronUp, Search } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";
import type { Formula } from "../backend.d";
import { BookmarkButton } from "../components/shared/BookmarkButton";
import { FORMULA_CATEGORIES } from "../data/formulas";
import { useAllFormulas, useBookmarks } from "../hooks/useQueries";

interface Variable {
  symbol: string;
  unit: string;
  description: string;
}

const CATEGORY_EXPLANATIONS: Record<
  string,
  { concept: string; example: string }
> = {
  Structural: {
    concept:
      "Structural engineering deals with the analysis and design of load-bearing structures, ensuring safety and serviceability under applied loads.",
    example:
      "A simply supported concrete beam of 6m span carrying floor loads of 20 kN/m.",
  },
  Geotechnical: {
    concept:
      "Geotechnical engineering focuses on soil and rock mechanics, foundation design, and the interaction between structures and earth materials.",
    example:
      "Designing a shallow footing for a 500 kN column load on medium stiff clay.",
  },
  Materials: {
    concept:
      "Materials science in civil engineering examines mechanical properties such as strength, stiffness, and ductility of construction materials under load.",
    example:
      "Verifying that a steel rod under 100 kN tension stays within the elastic range for Grade 250 steel.",
  },
  Hydraulics: {
    concept:
      "Hydraulic engineering applies fluid mechanics to design water-carrying systems including pipes, channels, stormwater drains, and dams.",
    example:
      "Sizing a stormwater channel to carry a design flow of 2.5 m\u00b3/s in a 1% AEP storm.",
  },
};

function FormulaCard({
  formula,
  isBookmarked,
  onBookmarkToggle,
}: {
  formula: Formula;
  isBookmarked: boolean;
  onBookmarkToggle: () => void;
}) {
  const [expanded, setExpanded] = useState(false);
  let variables: Variable[] = [];
  try {
    variables = JSON.parse(formula.variablesJson);
  } catch {
    /* ignore */
  }
  const catInfo = CATEGORY_EXPLANATIONS[formula.category] ?? {
    concept: "",
    example: "",
  };

  return (
    <div className="card-glow rounded-xl border border-border overflow-hidden">
      <div className="flex items-start gap-3 p-4">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1.5 flex-wrap">
            <Badge
              variant="secondary"
              className="text-xs px-2 py-0 bg-teal/10 text-teal border-teal/20"
            >
              {formula.category}
            </Badge>
          </div>
          <h3 className="font-semibold text-foreground text-sm leading-snug">
            {formula.name}
          </h3>
          <p className="font-mono text-teal text-xs mt-1.5 bg-teal/5 border border-teal/15 rounded px-2.5 py-1 inline-block">
            {formula.equation}
          </p>
          <p className="text-xs text-muted-foreground mt-2 leading-relaxed">
            {formula.description}
          </p>
        </div>
        <div className="flex items-center gap-1 shrink-0">
          <BookmarkButton
            isBookmarked={isBookmarked}
            onToggle={onBookmarkToggle}
            ocid={`reference.formula_${formula.id}.toggle`}
          />
          <button
            type="button"
            data-ocid={`reference.formula_${formula.id}.panel`}
            onClick={() => setExpanded((v) => !v)}
            aria-label={expanded ? "Collapse details" : "Expand details"}
            className="h-7 w-7 rounded-md bg-muted/40 border border-border text-muted-foreground hover:text-foreground flex items-center justify-center transition-colors"
          >
            {expanded ? (
              <ChevronUp className="h-3.5 w-3.5" />
            ) : (
              <ChevronDown className="h-3.5 w-3.5" />
            )}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="border-t border-border p-4 space-y-4">
              {variables.length > 0 && (
                <div>
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                    Variables
                  </p>
                  <div className="grid gap-1.5">
                    {variables.map((v) => (
                      <div
                        key={v.symbol}
                        className="flex items-start gap-3 text-xs"
                      >
                        <code className="font-mono text-teal min-w-[64px] shrink-0 bg-teal/5 border border-teal/15 rounded px-1.5 py-0.5">
                          {v.symbol}
                        </code>
                        <span className="text-muted-foreground min-w-[48px] shrink-0">
                          {v.unit}
                        </span>
                        <span className="text-foreground/80">
                          {v.description}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {catInfo.concept && (
                <div>
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">
                    Concept
                  </p>
                  <p className="text-xs text-foreground/80 leading-relaxed">
                    {catInfo.concept}
                  </p>
                </div>
              )}

              {catInfo.example && (
                <div>
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5">
                    Example Use Case
                  </p>
                  <p className="text-xs text-foreground/80 leading-relaxed bg-muted/30 rounded-lg px-3 py-2 border border-border">
                    {catInfo.example}
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function ReferencePage() {
  const { data: allFormulas, isLoading } = useAllFormulas();
  const { isBookmarked, toggle } = useBookmarks();
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const filtered = useMemo(() => {
    let list = allFormulas ?? [];
    if (activeCategory !== "All")
      list = list.filter((f) => f.category === activeCategory);
    if (search.trim()) {
      const kw = search.toLowerCase();
      list = list.filter(
        (f) =>
          f.name.toLowerCase().includes(kw) ||
          f.equation.toLowerCase().includes(kw) ||
          f.description.toLowerCase().includes(kw),
      );
    }
    return list;
  }, [allFormulas, activeCategory, search]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="p-6 space-y-6"
    >
      <div className="flex flex-col sm:flex-row sm:items-end gap-4">
        <div className="flex-1">
          <h1 className="text-2xl font-semibold text-foreground">
            Reference \u2014 Formula Library
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            Browse and bookmark civil engineering formulas by category.
          </p>
        </div>
        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
          <Input
            data-ocid="reference.search_input"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search formulas\u2026"
            className="pl-8 h-8 text-sm bg-muted/50 border-border"
          />
        </div>
      </div>

      <Tabs value={activeCategory} onValueChange={setActiveCategory}>
        <TabsList className="bg-muted/40 border border-border p-0.5 flex-wrap gap-0.5 h-auto">
          {["All", ...FORMULA_CATEGORIES].map((cat) => (
            <TabsTrigger
              key={cat}
              value={cat}
              data-ocid={`reference.${cat.toLowerCase()}.tab`}
              className="text-xs data-[state=active]:bg-teal/20 data-[state=active]:text-teal data-[state=active]:border data-[state=active]:border-teal/30"
            >
              {cat}
            </TabsTrigger>
          ))}
        </TabsList>

        {["All", ...FORMULA_CATEGORIES].map((cat) => (
          <TabsContent key={cat} value={cat} className="mt-4">
            {isLoading ? (
              <div
                data-ocid="reference.formulas.loading_state"
                className="space-y-3"
              >
                {Array.from({ length: 4 }).map((_, i) => (
                  // biome-ignore lint/suspicious/noArrayIndexKey: skeleton placeholders
                  <Skeleton key={i} className="h-24 rounded-xl bg-muted/40" />
                ))}
              </div>
            ) : filtered.length === 0 ? (
              <div
                data-ocid="reference.formulas.empty_state"
                className="text-center py-16 text-muted-foreground"
              >
                <p className="text-lg font-medium">No formulas found</p>
                <p className="text-sm mt-1">
                  Try a different search term or category
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {filtered.map((formula, i) => (
                  <motion.div
                    key={String(formula.id)}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.04 }}
                    data-ocid={`reference.formulas.item.${i + 1}`}
                  >
                    <FormulaCard
                      formula={formula}
                      isBookmarked={isBookmarked(formula.id)}
                      onBookmarkToggle={() =>
                        toggle(formula.id, formula.name, "formula")
                      }
                    />
                  </motion.div>
                ))}
              </div>
            )}
          </TabsContent>
        ))}
      </Tabs>
    </motion.div>
  );
}
