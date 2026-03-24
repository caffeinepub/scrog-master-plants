import { Check } from "lucide-react";

export const PHASES = [
  { id: "germinacao", label: "Germinação", short: "Germ." },
  { id: "vegetativo", label: "Vegetativo", short: "Veg." },
  { id: "floracao", label: "Floração", short: "Flor." },
  { id: "colheita", label: "Colheita", short: "Colh." },
  { id: "concluido", label: "Concluído", short: "Conc." },
];

const PHASE_COLORS: Record<string, string> = {
  germinacao: "bg-emerald-500",
  vegetativo: "bg-green-500",
  floracao: "bg-purple-500",
  colheita: "bg-amber-500",
  concluido: "bg-teal-500",
};

interface Props {
  currentPhase: string;
  onPhaseChange?: (phase: string) => void;
  readonly?: boolean;
}

export default function PhaseStepper({
  currentPhase,
  onPhaseChange,
  readonly = false,
}: Props) {
  const currentIdx = PHASES.findIndex((p) => p.id === currentPhase);
  return (
    <div className="flex items-center">
      {PHASES.map((phase, idx) => {
        const isDone = idx < currentIdx;
        const isActive = idx === currentIdx;
        const isFuture = idx > currentIdx;
        return (
          <div key={phase.id} className="flex items-center">
            <button
              type="button"
              disabled={readonly}
              onClick={() => !readonly && onPhaseChange?.(phase.id)}
              className={[
                "flex flex-col items-center gap-1 px-2 py-1 rounded transition-all",
                !readonly ? "cursor-pointer hover:bg-muted" : "cursor-default",
              ].join(" ")}
              data-ocid="phase.button"
              title={phase.label}
            >
              <div
                className={[
                  "w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all",
                  isDone
                    ? "bg-accent text-accent-foreground"
                    : isActive
                      ? `${PHASE_COLORS[phase.id]} text-white ring-2 ring-offset-2 ring-offset-background ring-white/30`
                      : "bg-muted text-muted-foreground",
                ].join(" ")}
              >
                {isDone ? <Check className="w-4 h-4" /> : idx + 1}
              </div>
              <span
                className={[
                  "text-xs font-medium hidden sm:block",
                  isActive
                    ? "text-foreground"
                    : isFuture
                      ? "text-muted-foreground"
                      : "text-muted-foreground",
                ].join(" ")}
              >
                {phase.short}
              </span>
            </button>
            {idx < PHASES.length - 1 && (
              <div
                className={[
                  "h-0.5 w-6 sm:w-8 transition-all",
                  idx < currentIdx ? "bg-accent" : "bg-border",
                ].join(" ")}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
