import { Badge } from "@/components/ui/badge";
import { equipmentCategories } from "@/data/equipmentData";
import type { Equipment, EquipmentCategory } from "@/data/equipmentData";
import { Droplets, Filter, Gauge, Home, Layers, Sun, Wind } from "lucide-react";
import { useState } from "react";

const iconMap: Record<string, React.ReactNode> = {
  Sun: <Sun className="w-5 h-5" />,
  Wind: <Wind className="w-5 h-5" />,
  Filter: <Filter className="w-5 h-5" />,
  Home: <Home className="w-5 h-5" />,
  Layers: <Layers className="w-5 h-5" />,
  Droplets: <Droplets className="w-5 h-5" />,
  Gauge: <Gauge className="w-5 h-5" />,
};

const tierConfig = {
  bom: {
    label: "Bom",
    badgeClass: "bg-emerald-900/60 text-emerald-300 border-emerald-700",
    dotClass: "bg-emerald-500",
  },
  melhor: {
    label: "Melhor",
    badgeClass: "bg-blue-900/60 text-blue-300 border-blue-700",
    dotClass: "bg-blue-400",
  },
  premium: {
    label: "Premium",
    badgeClass: "bg-amber-900/60 text-amber-300 border-amber-700",
    dotClass: "bg-amber-400",
  },
};

function EquipmentCard({ item }: { item: Equipment }) {
  const config = tierConfig[item.tier];
  const isMelhor = item.tier === "melhor";

  return (
    <div
      className={`relative flex flex-col bg-secondary rounded-xl border ${
        isMelhor
          ? "border-blue-600/50 ring-1 ring-blue-600/20 shadow-lg shadow-blue-900/20"
          : "border-border"
      } p-5 gap-3 transition-all hover:border-accent/40`}
    >
      {isMelhor && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 bg-blue-600 text-white text-xs font-semibold rounded-full whitespace-nowrap">
          ✦ Mais Recomendado
        </div>
      )}
      <div className="flex items-start justify-between gap-2">
        <Badge
          variant="outline"
          className={`text-xs font-semibold px-2 py-0.5 ${config.badgeClass}`}
        >
          <span
            className={`w-1.5 h-1.5 rounded-full ${config.dotClass} mr-1.5 inline-block`}
          />
          {config.label}
        </Badge>
      </div>
      <div>
        <h3 className="font-semibold text-foreground text-sm leading-snug">
          {item.name}
        </h3>
        <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
          {item.specs}
        </p>
      </div>
      <p className="text-xs text-accent leading-relaxed flex-1">
        {item.highlight}
      </p>
      <div className="pt-2 border-t border-border">
        <span className="text-sm font-bold text-foreground">
          {item.priceRange}
        </span>
        <span className="text-xs text-muted-foreground ml-1">estimado</span>
      </div>
    </div>
  );
}

function CategorySection({ category }: { category: EquipmentCategory }) {
  return (
    <section className="mb-12">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-9 h-9 rounded-lg bg-accent/20 flex items-center justify-center text-accent">
          {iconMap[category.icon]}
        </div>
        <div>
          <h2 className="font-display font-bold text-foreground text-lg">
            {category.label}
          </h2>
          <p className="text-xs text-muted-foreground">
            {category.description}
          </p>
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        {category.items.map((item) => (
          <EquipmentCard key={item.tier} item={item} />
        ))}
      </div>
    </section>
  );
}

export default function EquipmentPage() {
  const [activeCategory, setActiveCategory] = useState<string>("todos");

  const visibleCategories =
    activeCategory === "todos"
      ? equipmentCategories
      : equipmentCategories.filter((c) => c.id === activeCategory);

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      {/* Hero */}
      <div className="mb-10 text-center">
        <h1 className="font-display font-bold text-3xl sm:text-4xl text-foreground mb-3">
          Equipamentos <span className="text-accent">Recomendados</span>
        </h1>
        <p className="text-muted-foreground max-w-xl mx-auto text-sm leading-relaxed">
          Selecionados pelo melhor custo-benefício para cultivadores cannabis
          SCROG. Três níveis para cada orçamento:{" "}
          <strong className="text-foreground">Bom</strong>,{" "}
          <strong className="text-foreground">Melhor</strong> e{" "}
          <strong className="text-foreground">Premium</strong>.
        </p>
        <div className="flex items-center justify-center gap-4 mt-5 flex-wrap">
          {Object.entries(tierConfig).map(([tier, cfg]) => (
            <div key={tier} className="flex items-center gap-1.5">
              <span className={`w-2.5 h-2.5 rounded-full ${cfg.dotClass}`} />
              <span className="text-xs text-muted-foreground">{cfg.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Category Filter */}
      <div className="flex gap-2 flex-wrap mb-10">
        <button
          type="button"
          onClick={() => setActiveCategory("todos")}
          className={`px-3 py-1.5 text-sm rounded-lg border transition-all ${
            activeCategory === "todos"
              ? "bg-accent text-accent-foreground border-accent"
              : "bg-secondary border-border text-muted-foreground hover:text-foreground hover:border-accent/40"
          }`}
          data-ocid="equipment.tab"
        >
          Todos
        </button>
        {equipmentCategories.map((cat) => (
          <button
            type="button"
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`flex items-center gap-1.5 px-3 py-1.5 text-sm rounded-lg border transition-all ${
              activeCategory === cat.id
                ? "bg-accent text-accent-foreground border-accent"
                : "bg-secondary border-border text-muted-foreground hover:text-foreground hover:border-accent/40"
            }`}
            data-ocid="equipment.tab"
          >
            <span className="w-4 h-4 flex items-center justify-center">
              {iconMap[cat.icon]}
            </span>
            {cat.label}
          </button>
        ))}
      </div>

      {/* Categories */}
      {visibleCategories.map((category) => (
        <CategorySection key={category.id} category={category} />
      ))}
    </div>
  );
}
