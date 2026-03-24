import { Badge } from "@/components/ui/badge";
import { Droplets, FlaskConical, Leaf, Sun, Thermometer } from "lucide-react";
import type { Plant } from "../backend";

function difficultyStyle(d: string) {
  const map: Record<string, { label: string; color: string }> = {
    facil: { label: "Fácil", color: "bg-green-500/20 text-green-300" },
    medio: { label: "Médio", color: "bg-yellow-500/20 text-yellow-300" },
    dificil: { label: "Difícil", color: "bg-red-500/20 text-red-300" },
    beginner: { label: "Iniciante", color: "bg-green-500/20 text-green-300" },
    intermediate: {
      label: "Intermediário",
      color: "bg-yellow-500/20 text-yellow-300",
    },
    advanced: { label: "Avançado", color: "bg-red-500/20 text-red-300" },
    easy: { label: "Fácil", color: "bg-green-500/20 text-green-300" },
    medium: { label: "Médio", color: "bg-yellow-500/20 text-yellow-300" },
    hard: { label: "Difícil", color: "bg-red-500/20 text-red-300" },
  };
  return (
    map[d.toLowerCase()] || {
      label: d,
      color: "bg-muted text-muted-foreground",
    }
  );
}

interface Props {
  plant: Plant;
  onCreateProject?: (plant: Plant) => void;
}

export default function PlantCard({ plant, onCreateProject }: Props) {
  const diff = difficultyStyle(plant.difficulty);
  return (
    <div className="card-light rounded-2xl p-6 shadow-card space-y-5 animate-fade-up">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Leaf className="w-4 h-4 text-accent" />
            <h3 className="font-display font-bold text-lg text-card-foreground">
              {plant.name}
            </h3>
          </div>
          <p className="text-sm text-muted-foreground line-clamp-2">
            {plant.description}
          </p>
        </div>
        <Badge className={`${diff.color} border-0 shrink-0`}>
          {diff.label}
        </Badge>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        <StatItem
          icon={<Thermometer className="w-4 h-4 text-orange-400" />}
          label="Temperatura"
          value={`${plant.tempMin}°C – ${plant.tempMax}°C`}
        />
        <StatItem
          icon={<Droplets className="w-4 h-4 text-blue-400" />}
          label="Umidade"
          value={`${plant.humidityMin}% – ${plant.humidityMax}%`}
        />
        <StatItem
          icon={<Sun className="w-4 h-4 text-yellow-400" />}
          label="Luz (Veg./Flor.)"
          value={`${plant.lightHoursVeg}h / ${plant.lightHoursFlower}h`}
        />
      </div>
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-secondary rounded-xl p-3">
          <p className="text-xs text-muted-foreground mb-0.5">
            Fase Vegetativa
          </p>
          <p className="font-semibold text-secondary-foreground">
            {plant.vegetativeDays} dias
          </p>
        </div>
        <div className="bg-secondary rounded-xl p-3">
          <p className="text-xs text-muted-foreground mb-0.5">Floração</p>
          <p className="font-semibold text-secondary-foreground">
            {plant.floweringDays} dias
          </p>
        </div>
      </div>
      <div className="bg-secondary rounded-xl p-4 space-y-2">
        <div className="flex items-center gap-2 mb-2">
          <FlaskConical className="w-4 h-4 text-accent" />
          <span className="font-semibold text-sm text-secondary-foreground">
            Fertilizantes
          </span>
        </div>
        <div className="flex gap-6 text-sm">
          <div>
            <span className="text-muted-foreground">Vegetativo: </span>
            <span className="font-medium text-secondary-foreground">
              N-P-K {plant.fertilizerVeg.toString()}
            </span>
          </div>
          <div>
            <span className="text-muted-foreground">Floração: </span>
            <span className="font-medium text-secondary-foreground">
              N-P-K {plant.fertilizerFlower.toString()}
            </span>
          </div>
        </div>
      </div>
      {plant.tips.length > 0 && (
        <div className="space-y-2">
          <p className="font-semibold text-sm text-card-foreground">
            Dicas de Cultivo
          </p>
          <ul className="space-y-1.5">
            {plant.tips.map((tip) => (
              <li
                key={tip}
                className="flex gap-2 text-sm text-muted-foreground"
              >
                <span className="text-accent mt-0.5">→</span>
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
      {onCreateProject && (
        <button
          type="button"
          onClick={() => onCreateProject(plant)}
          className="w-full mt-2 py-2.5 rounded-xl bg-accent text-accent-foreground font-semibold text-sm hover:bg-accent/90 transition-colors"
          data-ocid="plant.primary_button"
        >
          Criar Projeto com Esta Planta
        </button>
      )}
    </div>
  );
}

function StatItem({
  icon,
  label,
  value,
}: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="bg-secondary rounded-xl p-3 flex flex-col gap-1">
      <div className="flex items-center gap-1.5">
        {icon}
        <span className="text-xs text-muted-foreground">{label}</span>
      </div>
      <span className="font-semibold text-sm text-secondary-foreground">
        {value}
      </span>
    </div>
  );
}
