import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { Link, useParams } from "@tanstack/react-router";
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Loader2,
  Save,
  Sprout,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import PhaseStepper, { PHASES } from "../components/PhaseStepper";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import { useGetProject, useUpdateProject } from "../hooks/useQueries";

const PHASE_LABELS: Record<string, string> = {
  germinacao: "Germinação",
  vegetativo: "Vegetativo",
  floracao: "Floração",
  colheita: "Colheita",
  concluido: "Concluído",
};

const PHASE_TIPS: Record<string, string[]> = {
  germinacao: [
    "Mantenha umidade alta (70–80%) e temperatura entre 22–26°C.",
    "Use papel toalha úmido ou cubos de rockwool para germinar.",
    "Não exponha as sementes à luz direta até a raiz aparecer.",
  ],
  vegetativo: [
    "Fotoperíodo: 18h de luz / 6h de escuro.",
    "Realize o Topping após 5–6 nós para estimular galhos laterais.",
    "Instale a rede SCROG a 20–40 cm acima dos vasos.",
    "Faça o 'tuck' (entlaçamento) diário até 70–80% da rede preenchida.",
    "Fertilize com nutrientes ricos em Nitrogênio.",
  ],
  floracao: [
    "Mude o fotoperíodo para 12h/12h para iniciar a floração.",
    "Continue o entlaçamento durante o 'stretch' (primeiras 2–3 semanas).",
    "Faça lollipopping dos galhos inferiores abaixo da rede.",
    "Fertilize com Fósforo e Potássio altos.",
    "Monitore umidade — reduza para 40–50% na floração tardia.",
  ],
  colheita: [
    "Observe os tricomas com lupa 30–60x: leitosos = máximo potencial, âmbar = mais relaxante.",
    "Faça flush (lavagem) com água pura por 1–2 semanas antes da colheita.",
    "Corte, apare e pendure de cabeça para baixo em local escuro e ventilado.",
  ],
  concluido: [
    "Parabéns! Documente os resultados para aprimorar o próximo cultivo.",
    "Cure por 2–8 semanas em potes de vidro para melhor sabor e potência.",
  ],
};

const PHASE_CHECKLIST: Record<string, string[]> = {
  germinacao: [
    "Semente germinada",
    "Raiz visível",
    "Primeiros cotilédones abertos",
  ],
  vegetativo: [
    "Topping realizado",
    "Rede instalada",
    "70% da rede preenchida",
    "Lollipopping feito",
  ],
  floracao: [
    "Fotoperíodo 12/12 iniciado",
    "Stretch concluído",
    "Flores formando",
    "Flush iniciado",
  ],
  colheita: [
    "Tricomas leitosos/âmbar",
    "Flush completo",
    "Colheita realizada",
    "Secagem iniciada",
  ],
  concluido: ["Secagem completa", "Cura iniciada", "Resultado documentado"],
};

export default function ProjectDetailPage() {
  const { id } = useParams({ from: "/projetos/$id" });
  const { identity } = useInternetIdentity();
  const { data: project, isLoading } = useGetProject(id ? BigInt(id) : null);
  const { mutate: updateProject, isPending } = useUpdateProject();

  const [editName, setEditName] = useState("");
  const [editNotes, setEditNotes] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [checked, setChecked] = useState<Set<string>>(new Set());

  const handleEdit = () => {
    if (!project) return;
    setEditName(project.name);
    setEditNotes(project.notes);
    setIsEditing(true);
  };

  const handleSave = () => {
    if (!project || !identity) return;
    updateProject(
      { ...project, name: editName.trim() || project.name, notes: editNotes },
      {
        onSuccess: () => {
          toast.success("Projeto atualizado!");
          setIsEditing(false);
        },
        onError: () => toast.error("Erro ao atualizar."),
      },
    );
  };

  const handlePhaseChange = (phase: string) => {
    if (!project || !identity) return;
    updateProject(
      { ...project, currentPhase: phase },
      {
        onSuccess: () =>
          toast.success(`Fase atualizada para ${PHASE_LABELS[phase]}!`),
        onError: () => toast.error("Erro ao atualizar fase."),
      },
    );
  };

  const toggleCheck = (item: string) =>
    setChecked((prev) => {
      const n = new Set(prev);
      n.has(item) ? n.delete(item) : n.add(item);
      return n;
    });

  const daysSince = (startDate: bigint) =>
    Math.max(0, Math.floor((Date.now() - Number(startDate)) / 86400000));

  if (isLoading) {
    return (
      <div
        className="max-w-3xl mx-auto px-4 py-10 space-y-5"
        data-ocid="project_detail.loading_state"
      >
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-48 rounded-2xl" />
        <Skeleton className="h-32 rounded-2xl" />
      </div>
    );
  }

  if (!project) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <p className="text-muted-foreground">Projeto não encontrado.</p>
        <Link to="/projetos">
          <Button
            variant="outline"
            size="sm"
            className="mt-4"
            data-ocid="project_detail.secondary_button"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Voltar
          </Button>
        </Link>
      </div>
    );
  }

  const tips = PHASE_TIPS[project.currentPhase] || [];
  const checklist = PHASE_CHECKLIST[project.currentPhase] || [];
  const currentIdx = PHASES.findIndex((p) => p.id === project.currentPhase);
  const nextPhase = PHASES[currentIdx + 1];

  return (
    <div className="max-w-3xl mx-auto px-4 py-10 space-y-6">
      <Link
        to="/projetos"
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
        data-ocid="project_detail.link"
      >
        <ArrowLeft className="w-4 h-4" />
        Meus Projetos
      </Link>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-secondary rounded-2xl border border-border p-6"
      >
        <div className="flex items-start justify-between gap-4 mb-5">
          <div className="flex-1">
            {isEditing ? (
              <Input
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                className="font-display font-bold text-xl h-auto py-1 mb-1"
                data-ocid="project_detail.input"
              />
            ) : (
              <h1 className="font-display font-bold text-xl text-foreground">
                {project.name}
              </h1>
            )}
            <div className="flex items-center gap-2 mt-1">
              <Sprout className="w-3.5 h-3.5 text-accent" />
              <span className="text-sm text-muted-foreground">
                {project.plantName}
              </span>
              <Separator orientation="vertical" className="h-3" />
              <Calendar className="w-3.5 h-3.5 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">
                {daysSince(project.startDate)} dias
              </span>
            </div>
          </div>
          <div className="flex gap-2">
            {isEditing ? (
              <>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => setIsEditing(false)}
                  data-ocid="project_detail.cancel_button"
                >
                  Cancelar
                </Button>
                <Button
                  size="sm"
                  onClick={handleSave}
                  disabled={isPending}
                  data-ocid="project_detail.save_button"
                >
                  {isPending ? (
                    <Loader2 className="w-4 h-4 mr-1.5 animate-spin" />
                  ) : (
                    <Save className="w-4 h-4 mr-1.5" />
                  )}
                  Salvar
                </Button>
              </>
            ) : (
              <Button
                size="sm"
                variant="outline"
                onClick={handleEdit}
                data-ocid="project_detail.edit_button"
              >
                Editar
              </Button>
            )}
          </div>
        </div>
        <div className="mb-4">
          <p className="text-xs text-muted-foreground mb-3">Fase Atual</p>
          <PhaseStepper
            currentPhase={project.currentPhase}
            onPhaseChange={handlePhaseChange}
            readonly={!identity}
          />
        </div>
        {nextPhase && (
          <Button
            size="sm"
            variant="outline"
            onClick={() => handlePhaseChange(nextPhase.id)}
            disabled={isPending}
            className="mt-2 border-accent/40 text-accent hover:bg-accent/10"
            data-ocid="project_detail.primary_button"
          >
            Avançar para {nextPhase.label} →
          </Button>
        )}
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-secondary rounded-2xl border border-border p-6"
      >
        <Label className="text-sm font-semibold text-foreground mb-3 block">
          Notas
        </Label>
        {isEditing ? (
          <Textarea
            value={editNotes}
            onChange={(e) => setEditNotes(e.target.value)}
            rows={4}
            placeholder="Anotações sobre o cultivo..."
            data-ocid="project_detail.textarea"
          />
        ) : (
          <p className="text-sm text-muted-foreground">
            {project.notes || (
              <span className="italic opacity-60">Nenhuma nota ainda.</span>
            )}
          </p>
        )}
      </motion.div>

      {checklist.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="bg-secondary rounded-2xl border border-border p-6"
        >
          <h2 className="font-display font-bold text-foreground mb-4">
            Checklist — {PHASE_LABELS[project.currentPhase]}
          </h2>
          <ul className="space-y-2">
            {checklist.map((item) => (
              <li key={item}>
                <button
                  type="button"
                  className="flex items-center gap-3 w-full text-left cursor-pointer"
                  onClick={() => toggleCheck(item)}
                >
                  <div
                    className={[
                      "w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all shrink-0",
                      checked.has(item)
                        ? "border-accent bg-accent/20"
                        : "border-border",
                    ].join(" ")}
                  >
                    {checked.has(item) && (
                      <CheckCircle2 className="w-3.5 h-3.5 text-accent" />
                    )}
                  </div>
                  <span
                    className={[
                      "text-sm transition-all",
                      checked.has(item)
                        ? "line-through text-muted-foreground"
                        : "text-foreground",
                    ].join(" ")}
                  >
                    {item}
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </motion.div>
      )}

      {tips.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="card-light rounded-2xl p-6"
        >
          <h2 className="font-display font-bold text-card-foreground mb-4">
            Dicas para {PHASE_LABELS[project.currentPhase]}
          </h2>
          <ul className="space-y-2.5">
            {tips.map((tip) => (
              <li
                key={tip}
                className="flex gap-3 text-sm text-muted-foreground"
              >
                <span className="text-accent font-bold shrink-0 mt-0.5">→</span>
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      )}
    </div>
  );
}
