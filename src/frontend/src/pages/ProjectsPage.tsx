import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "@tanstack/react-router";
import { ArrowRight, LogIn, Plus, Sprout, Trash2 } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import PhaseStepper from "../components/PhaseStepper";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import { useDeleteProject, useGetOwnProjects } from "../hooks/useQueries";

const PHASE_LABELS: Record<string, string> = {
  germinacao: "Germinação",
  vegetativo: "Vegetativo",
  floracao: "Floração",
  colheita: "Colheita",
  concluido: "Concluído",
};
const PHASE_BADGE: Record<string, string> = {
  germinacao: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",
  vegetativo: "bg-green-500/20 text-green-300 border-green-500/30",
  floracao: "bg-purple-500/20 text-purple-300 border-purple-500/30",
  colheita: "bg-amber-500/20 text-amber-300 border-amber-500/30",
  concluido: "bg-teal-500/20 text-teal-300 border-teal-500/30",
};

export default function ProjectsPage() {
  const { identity, login, loginStatus } = useInternetIdentity();
  const isAuthenticated = !!identity;
  const { data: projects = [], isLoading } = useGetOwnProjects();
  const { mutate: deleteProject, isPending: isDeleting } = useDeleteProject();
  const [deletingId, setDeletingId] = useState<bigint | null>(null);

  const handleDelete = (id: bigint) => {
    setDeletingId(id);
    deleteProject(id, {
      onSuccess: () => {
        toast.success("Projeto removido.");
        setDeletingId(null);
      },
      onError: () => {
        toast.error("Erro ao remover.");
        setDeletingId(null);
      },
    });
  };

  const daysSince = (startDate: bigint) =>
    Math.max(0, Math.floor((Date.now() - Number(startDate)) / 86400000));

  if (!isAuthenticated) {
    return (
      <div className="max-w-6xl mx-auto px-4 py-20 text-center">
        <Sprout className="w-16 h-16 text-accent mx-auto mb-6 opacity-60" />
        <h1 className="font-display text-2xl font-bold text-foreground mb-3">
          Meus Projetos
        </h1>
        <p className="text-muted-foreground mb-8 max-w-sm mx-auto">
          Faça login para criar e acompanhar seus projetos de cultivo SCROG.
        </p>
        <Button
          onClick={() => login()}
          disabled={loginStatus === "logging-in"}
          className="bg-accent text-accent-foreground hover:bg-accent/90"
          data-ocid="projects.primary_button"
        >
          <LogIn className="w-4 h-4 mr-2" />
          {loginStatus === "logging-in" ? "Entrando..." : "Entrar"}
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-display text-2xl font-bold text-foreground">
            Meus Projetos
          </h1>
          <p className="text-muted-foreground mt-1">
            {projects.length} projeto{projects.length !== 1 ? "s" : ""} de
            cultivo
          </p>
        </div>
        <Link to="/guia">
          <Button
            className="bg-accent text-accent-foreground hover:bg-accent/90"
            data-ocid="projects.primary_button"
          >
            <Plus className="w-4 h-4 mr-2" />
            Novo Projeto
          </Button>
        </Link>
      </div>

      {isLoading ? (
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
          data-ocid="projects.loading_state"
        >
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-52 rounded-2xl" />
          ))}
        </div>
      ) : projects.length === 0 ? (
        <div
          className="text-center py-20 rounded-2xl border border-dashed border-border"
          data-ocid="projects.empty_state"
        >
          <Sprout className="w-14 h-14 text-muted-foreground mx-auto mb-4" />
          <h3 className="font-display font-bold text-lg text-foreground mb-2">
            Nenhum projeto ainda
          </h3>
          <p className="text-muted-foreground mb-6 max-w-xs mx-auto">
            Comece buscando uma planta e crie seu primeiro projeto SCROG.
          </p>
          <Link to="/guia">
            <Button
              variant="outline"
              size="sm"
              data-ocid="projects.secondary_button"
            >
              <Sprout className="w-4 h-4 mr-2" />
              Buscar Planta
            </Button>
          </Link>
        </div>
      ) : (
        <AnimatePresence>
          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
            data-ocid="projects.list"
          >
            {projects.map((project, i) => (
              <motion.div
                key={project.id.toString()}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ delay: i * 0.06 }}
                className="bg-secondary rounded-2xl border border-border p-5 hover:border-accent/40 hover:shadow-card-hover transition-all"
                data-ocid={`projects.item.${i + 1}`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-foreground truncate">
                      {project.name}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      {project.plantName}
                    </p>
                  </div>
                  <Badge
                    className={`text-xs border ml-2 shrink-0 ${PHASE_BADGE[project.currentPhase] || "bg-muted text-muted-foreground"}`}
                  >
                    {PHASE_LABELS[project.currentPhase] || project.currentPhase}
                  </Badge>
                </div>
                <PhaseStepper currentPhase={project.currentPhase} readonly />
                <p className="text-xs text-muted-foreground mt-3 mb-4">
                  {daysSince(project.startDate)} dias em cultivo
                </p>
                <div className="flex gap-2">
                  <Link
                    to="/projetos/$id"
                    params={{ id: project.id.toString() }}
                    className="flex-1"
                  >
                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full"
                      data-ocid="projects.secondary_button"
                    >
                      Ver Detalhes <ArrowRight className="w-3.5 h-3.5 ml-1" />
                    </Button>
                  </Link>
                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-destructive hover:text-destructive hover:bg-destructive/10 px-3"
                        disabled={isDeleting && deletingId === project.id}
                        data-ocid={`projects.delete_button.${i + 1}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent data-ocid="projects.dialog">
                      <AlertDialogHeader>
                        <AlertDialogTitle>Remover Projeto?</AlertDialogTitle>
                        <AlertDialogDescription>
                          Esta ação não pode ser desfeita. O projeto{" "}
                          <strong>{project.name}</strong> será removido
                          permanentemente.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel data-ocid="projects.cancel_button">
                          Cancelar
                        </AlertDialogCancel>
                        <AlertDialogAction
                          onClick={() => handleDelete(project.id)}
                          className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                          data-ocid="projects.confirm_button"
                        >
                          Remover
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </div>
              </motion.div>
            ))}
          </div>
        </AnimatePresence>
      )}
    </div>
  );
}
