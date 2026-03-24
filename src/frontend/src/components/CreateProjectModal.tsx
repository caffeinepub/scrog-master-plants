import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useRouter } from "@tanstack/react-router";
import { Loader2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import type { Plant } from "../backend";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import { useCreateProject } from "../hooks/useQueries";

interface Props {
  plant: Plant;
  open: boolean;
  onClose: () => void;
}

export default function CreateProjectModal({ plant, open, onClose }: Props) {
  const [name, setName] = useState(`Projeto ${plant.name}`);
  const [notes, setNotes] = useState("");
  const { mutate: createProject, isPending } = useCreateProject();
  const { identity } = useInternetIdentity();
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!identity) return;
    createProject(
      {
        id: BigInt(0),
        name: name.trim(),
        plantName: plant.name,
        owner: identity.getPrincipal(),
        startDate: BigInt(Date.now()),
        currentPhase: "germinacao",
        notes,
      },
      {
        onSuccess: (id) => {
          toast.success("Projeto criado!");
          onClose();
          router.navigate({
            to: "/projetos/$id",
            params: { id: id.toString() },
          });
        },
        onError: () => toast.error("Erro ao criar projeto."),
      },
    );
  };

  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent className="sm:max-w-md" data-ocid="create_project.dialog">
        <DialogHeader>
          <DialogTitle className="font-display">
            Novo Projeto — {plant.name}
          </DialogTitle>
          <DialogDescription>
            Crie um projeto de cultivo para acompanhar cada fase.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 mt-2">
          <div className="space-y-2">
            <Label htmlFor="proj-name">Nome do Projeto</Label>
            <Input
              id="proj-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              data-ocid="create_project.input"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="proj-notes">Notas (opcional)</Label>
            <Textarea
              id="proj-notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Observações sobre o cultivo..."
              rows={3}
              data-ocid="create_project.textarea"
            />
          </div>
          <DialogFooter className="gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              data-ocid="create_project.cancel_button"
            >
              Cancelar
            </Button>
            <Button
              type="submit"
              disabled={isPending || !name.trim()}
              data-ocid="create_project.submit_button"
            >
              {isPending ? (
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
              ) : null}
              {isPending ? "Criando..." : "Criar Projeto"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
