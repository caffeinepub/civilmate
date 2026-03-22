import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Activity,
  ArrowRight,
  BarChart3,
  BookOpen,
  Box,
  Calculator,
  Gauge,
  Grid3x3,
  Layers,
  Ruler,
  Square,
} from "lucide-react";
import { motion } from "motion/react";
import type { Formula } from "../backend.d";
import type { Page } from "../components/layout/Sidebar";
import { TOOLS } from "../data/tools";

const ICON_MAP: Record<string, React.ElementType> = {
  Ruler,
  Calculator,
  BookOpen,
  Gauge,
  BarChart3,
  Activity,
  Layers,
  Grid3x3,
  Square,
  Box,
};

interface DashboardProps {
  onNavigate: (page: Page) => void;
  formulas: Formula[];
  bookmarkCount: number;
  searchQuery: string;
}

const STAT_ITEMS = [
  { label: "Tools Available", value: 8, color: "text-teal" },
  { label: "Formulas", value: 15, color: "text-teal" },
  { label: "Calculators", value: 4, color: "text-teal" },
  { label: "Converters", value: 4, color: "text-teal" },
];

export function Dashboard({ onNavigate, searchQuery }: DashboardProps) {
  const filteredTools = searchQuery
    ? TOOLS.filter(
        (t) =>
          t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          t.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
          t.tags.some((tag) =>
            tag.toLowerCase().includes(searchQuery.toLowerCase()),
          ),
      )
    : TOOLS;

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="p-6 space-y-8"
    >
      {/* Welcome row */}
      <div>
        <h1 className="text-2xl font-semibold text-foreground">
          Engineering Toolkit
        </h1>
        <p className="text-muted-foreground text-sm mt-1">
          Professional tools for civil engineering calculations, conversions,
          and reference.
        </p>
      </div>

      {/* KPI stats strip */}
      <div
        data-ocid="dashboard.stats.card"
        className="grid grid-cols-2 sm:grid-cols-4 gap-px bg-border rounded-xl overflow-hidden border border-border"
      >
        {STAT_ITEMS.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.06 }}
            className="bg-card px-5 py-4"
          >
            <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider">
              {stat.label}
            </p>
            <p className={`text-3xl font-bold mt-1 ${stat.color}`}>
              {stat.value}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Quick categories */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          {
            page: "design" as Page,
            label: "Design",
            sub: "Unit Converters",
            Icon: Ruler,
            count: 4,
            color: "from-teal/20 to-transparent",
          },
          {
            page: "calculations" as Page,
            label: "Calculations",
            sub: "Quick Calculators",
            Icon: Calculator,
            count: 4,
            color: "from-blue-500/15 to-transparent",
          },
          {
            page: "reference" as Page,
            label: "Reference",
            sub: "Formula Library",
            Icon: BookOpen,
            count: 15,
            color: "from-emerald-500/15 to-transparent",
          },
        ].map(({ page, label, sub, Icon, count, color }, i) => (
          <motion.button
            key={page}
            data-ocid={`dashboard.${page}.card`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + i * 0.08 }}
            onClick={() => onNavigate(page)}
            className={`card-glow bg-gradient-to-br ${color} rounded-xl p-5 border border-border text-left hover:scale-[1.02] transition-transform`}
          >
            <div className="icon-tile w-9 h-9 rounded-lg flex items-center justify-center text-teal mb-3">
              <Icon className="h-4.5 w-4.5" />
            </div>
            <p className="font-semibold text-foreground">{label}</p>
            <p className="text-xs text-muted-foreground mt-0.5">{sub}</p>
            <p className="text-xs text-teal mt-2">{count} tools →</p>
          </motion.button>
        ))}
      </div>

      {/* Tools grid */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-semibold text-foreground">
            Engineering Toolkit
          </h2>
          {searchQuery && (
            <p className="text-xs text-muted-foreground">
              {filteredTools.length} result(s)
            </p>
          )}
        </div>

        {filteredTools.length === 0 ? (
          <div
            data-ocid="dashboard.tools.empty_state"
            className="text-center py-16 text-muted-foreground"
          >
            <p className="text-lg font-medium">No tools found</p>
            <p className="text-sm mt-1">Try a different search term</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredTools.map((tool, i) => {
              const Icon = ICON_MAP[tool.icon] ?? Calculator;
              return (
                <motion.div
                  key={tool.id}
                  data-ocid={`dashboard.tools.item.${i + 1}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15 + i * 0.05 }}
                  className="card-glow rounded-xl border border-border p-5 flex flex-col gap-3 hover:border-teal/40 transition-colors"
                >
                  {/* Icon tile + category chip */}
                  <div className="flex items-start justify-between">
                    <div className="icon-tile w-10 h-10 rounded-lg flex items-center justify-center text-teal">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="flex gap-1.5 flex-wrap justify-end">
                      <Badge
                        variant="secondary"
                        className="text-xs px-2 py-0 bg-muted/60 text-muted-foreground border-border"
                      >
                        {tool.category}
                      </Badge>
                      <Badge
                        variant="secondary"
                        className="text-xs px-2 py-0 bg-teal/10 text-teal border-teal/20"
                      >
                        {tool.type}
                      </Badge>
                    </div>
                  </div>

                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground text-sm leading-snug">
                      {tool.name}
                    </h3>
                    <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                      {tool.description}
                    </p>
                  </div>

                  <Button
                    data-ocid={`dashboard.tools.item.${i + 1}.primary_button`}
                    onClick={() => onNavigate(tool.page)}
                    className="btn-teal w-full h-8 text-xs font-medium rounded-lg"
                  >
                    Launch Tool <ArrowRight className="h-3 w-3 ml-1" />
                  </Button>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </motion.div>
  );
}
