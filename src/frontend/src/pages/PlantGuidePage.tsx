import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useRouter } from "@tanstack/react-router";
import { AlertCircle, Leaf, Search } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import type { Plant } from "../backend";
import CreateProjectModal from "../components/CreateProjectModal";
import PlantCard from "../components/PlantCard";
import { type PlantData, searchPlants } from "../data/plantData";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

const CANNABIS_SUGGESTIONS = [
  "Cannabis Sativa",
  "Cannabis Indica",
  "OG Kush",
  "White Widow",
  "Blue Dream",
  "Northern Lights",
];

function toBackendPlant(p: PlantData): Plant {
  return {
    name: p.name,
    description: p.description,
    difficulty: p.difficulty,
    tips: p.tips,
    vegetativeDays: BigInt(p.vegetativeDays),
    floweringDays: BigInt(p.floweringDays),
    lightHoursVeg: BigInt(p.lightHoursVeg),
    lightHoursFlower: BigInt(p.lightHoursFlower),
    tempMin: BigInt(p.tempMin),
    tempMax: BigInt(p.tempMax),
    humidityMin: BigInt(p.humidityMin),
    humidityMax: BigInt(p.humidityMax),
    fertilizerVeg: BigInt(p.fertilizerVeg),
    fertilizerFlower: BigInt(p.fertilizerFlower),
  };
}

export default function PlantGuidePage() {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [submitted, setSubmitted] = useState("");
  const [selectedPlant, setSelectedPlant] = useState<Plant | null>(null);
  const { identity } = useInternetIdentity();

  const plants = submitted ? searchPlants(submitted) : [];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(query.trim());
  };

  const handleSuggestion = (name: string) => {
    setQuery(name);
    setSubmitted(name);
  };

  const handleCreateProject = (plant: Plant) => {
    if (!identity) {
      router.navigate({ to: "/projetos" });
      return;
    }
    setSelectedPlant(plant);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-10 space-y-8">
      <div>
        <h1 className="font-display text-2xl font-bold text-foreground mb-1">
          Guia de Genéticas
        </h1>
        <p className="text-muted-foreground">
          Busque qualquer variedade de cannabis para ver detalhes completos de
          cultivo SCROG.
        </p>
      </div>

      <form onSubmit={handleSearch} className="flex gap-2 max-w-xl">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Ex: OG Kush, Blue Dream, Cannabis Sativa..."
            className="pl-9"
            data-ocid="guide.search_input"
          />
        </div>
        <Button type="submit" data-ocid="guide.submit_button">
          Buscar
        </Button>
      </form>

      <AnimatePresence mode="wait">
        {submitted && plants.length === 0 ? (
          <motion.div
            key="empty"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-16"
            data-ocid="guide.empty_state"
          >
            <AlertCircle className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="font-display font-bold text-lg text-foreground mb-2">
              Genética não encontrada
            </h3>
            <p className="text-muted-foreground max-w-md mx-auto mb-6">
              Não encontramos resultados para <strong>"{submitted}"</strong>.
              Tente buscar por tipo (Sativa, Indica, Hibrida) ou pelo nome da
              genética.
            </p>
            <div className="flex flex-wrap gap-2 justify-center">
              {CANNABIS_SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => handleSuggestion(s)}
                  className="px-3 py-1.5 rounded-full bg-accent/10 text-accent border border-accent/30 text-sm hover:bg-accent/20 transition-colors"
                >
                  {s}
                </button>
              ))}
            </div>
          </motion.div>
        ) : plants.length > 0 ? (
          <motion.div
            key="results"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-6"
            data-ocid="guide.list"
          >
            {plants.map((plant, i) => (
              <motion.div
                key={plant.name}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
                data-ocid={`guide.item.${i + 1}`}
              >
                <PlantCard
                  plant={toBackendPlant(plant)}
                  onCreateProject={handleCreateProject}
                />
              </motion.div>
            ))}
          </motion.div>
        ) : (
          <motion.div
            key="intro"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-8"
          >
            <div className="text-center py-8">
              <Leaf className="w-16 h-16 text-accent mx-auto mb-5 opacity-60" />
              <h3 className="font-display font-bold text-xl text-foreground mb-2">
                Explore as Genéticas
              </h3>
              <p className="text-muted-foreground max-w-sm mx-auto">
                Busque por tipo (Sativa, Indica, Hibrida) ou pelo nome da
                variedade para ver todas as informações de cultivo SCROG.
              </p>
            </div>
            <div>
              <p className="text-sm font-semibold text-foreground mb-3">
                Sugestões populares
              </p>
              <div className="flex flex-wrap gap-2">
                {CANNABIS_SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => handleSuggestion(s)}
                    className="px-3 py-1.5 rounded-full bg-accent/10 text-accent border border-accent/30 text-sm hover:bg-accent/20 transition-colors"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {selectedPlant && (
        <CreateProjectModal
          plant={selectedPlant}
          open={!!selectedPlant}
          onClose={() => setSelectedPlant(null)}
        />
      )}
    </div>
  );
}
