import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Link, useRouter } from "@tanstack/react-router";
import {
  ArrowRight,
  BookOpen,
  Droplets,
  Grid3X3,
  Scissors,
  Search,
  Sprout,
  Sun,
  Thermometer,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import PhaseStepper from "../components/PhaseStepper";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import { useGetOwnProjects } from "../hooks/useQueries";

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

const EXPERT_TIPS = [
  "Escolha genéticas com muitos galhos laterais — Híbridas e Sativas respondem melhor.",
  "Mude para 12/12 com 70–80% da rede cheia. O 'stretch' de floração preencherá o resto.",
  "1 planta em vaso de 25–30L pode preencher 1 m². Ou 4 plantas em vasos de 11L para resultado mais rápido.",
  "Nutrição vegetativa: Nitrogênio alto. Floração: Fósforo e Potássio altos. pH 6.0–7.0 em solo.",
  "Desfolhe levemente no dia 21 de floração — remova apenas o que bloqueia a luz dos brotos.",
];

export default function HomePage() {
  const [search, setSearch] = useState("");
  const router = useRouter();
  const { identity } = useInternetIdentity();
  const isAuthenticated = !!identity;
  const { data: projects = [] } = useGetOwnProjects();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (search.trim())
      router.navigate({ to: "/guia", search: { q: search.trim() } as any });
  };

  const daysSince = (startDate: bigint) =>
    Math.max(0, Math.floor((Date.now() - Number(startDate)) / 86400000));

  return (
    <div>
      <section className="scrog-hero relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-15"
          style={{
            backgroundImage:
              "repeating-linear-gradient(0deg,transparent,transparent 40px,oklch(0.65 0.18 145 / 0.3) 40px,oklch(0.65 0.18 145 / 0.3) 41px),repeating-linear-gradient(90deg,transparent,transparent 40px,oklch(0.65 0.18 145 / 0.3) 40px,oklch(0.65 0.18 145 / 0.3) 41px)",
          }}
        />
        <div className="max-w-6xl mx-auto px-4 py-20 relative">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-2xl"
          >
            <span className="inline-block text-xs font-semibold uppercase tracking-widest text-accent mb-4 px-3 py-1 rounded-full border border-accent/30 bg-accent/10">
              Screen of Green
            </span>
            <h1 className="font-display text-4xl sm:text-5xl font-bold text-foreground leading-tight mb-4">
              Cultivo de Cannabis <span className="text-accent">SCROG.</span>
            </h1>
            <p className="text-muted-foreground text-lg mb-2">
              A plataforma definitiva para cultivadores de cannabis que querem
              maximizar rendimento com a técnica Screen of Green.
            </p>
            <p className="text-muted-foreground mb-8">
              Busque sua genética, gerencie seus projetos e domine cada fase do
              cultivo.
            </p>
            <form onSubmit={handleSearch} className="flex gap-2 mb-6 max-w-lg">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Ex: OG Kush, Blue Dream, Sativa..."
                  className="pl-9 bg-background/30 border-border/50 text-foreground placeholder:text-muted-foreground"
                  data-ocid="hero.search_input"
                />
              </div>
              <Button
                type="submit"
                className="bg-primary text-primary-foreground hover:bg-primary/90"
                data-ocid="hero.submit_button"
              >
                Buscar
              </Button>
            </form>
            <div className="flex flex-wrap gap-3">
              <Link to="/guia">
                <Button
                  variant="outline"
                  size="sm"
                  className="border-border/60 text-foreground hover:bg-muted"
                  data-ocid="hero.secondary_button"
                >
                  <BookOpen className="w-4 h-4 mr-2" />
                  Guia de Genéticas
                </Button>
              </Link>
              <Link to="/projetos">
                <Button
                  variant="outline"
                  size="sm"
                  className="border-border/60 text-foreground hover:bg-muted"
                  data-ocid="hero.secondary_button"
                >
                  <Sprout className="w-4 h-4 mr-2" />
                  Meus Cultivos
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <div className="max-w-6xl mx-auto px-4 py-10 space-y-12">
        <section>
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-display text-xl font-bold text-foreground">
              Meus Cultivos
            </h2>
            <Link
              to="/projetos"
              className="text-sm text-accent hover:underline flex items-center gap-1"
              data-ocid="projects.link"
            >
              Ver todos <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
          {!isAuthenticated ? (
            <div
              className="rounded-2xl border border-dashed border-border p-10 text-center"
              data-ocid="projects.empty_state"
            >
              <Sprout className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
              <p className="text-muted-foreground mb-4">
                Entre na sua conta para ver e gerenciar seus cultivos.
              </p>
              <Link to="/projetos">
                <Button
                  size="sm"
                  className="bg-accent text-accent-foreground"
                  data-ocid="projects.primary_button"
                >
                  Acessar Cultivos
                </Button>
              </Link>
            </div>
          ) : projects.length === 0 ? (
            <div
              className="rounded-2xl border border-dashed border-border p-10 text-center"
              data-ocid="projects.empty_state"
            >
              <Sprout className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
              <p className="text-muted-foreground mb-4">
                Nenhum cultivo ainda. Comece buscando uma genética!
              </p>
              <Link to="/guia">
                <Button
                  size="sm"
                  className="bg-accent text-accent-foreground"
                  data-ocid="projects.primary_button"
                >
                  Buscar Genética
                </Button>
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {projects.slice(0, 3).map((project, i) => (
                <Link
                  key={project.id.toString()}
                  to="/projetos/$id"
                  params={{ id: project.id.toString() }}
                  data-ocid={`projects.item.${i + 1}`}
                >
                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.08 }}
                    className="bg-secondary rounded-2xl p-5 border border-border hover:border-accent/40 hover:shadow-card-hover transition-all cursor-pointer"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="font-semibold text-foreground">
                          {project.name}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          {project.plantName}
                        </p>
                      </div>
                      <Badge
                        className={`text-xs border ${PHASE_BADGE[project.currentPhase] || "bg-muted text-muted-foreground"}`}
                      >
                        {PHASE_LABELS[project.currentPhase] ||
                          project.currentPhase}
                      </Badge>
                    </div>
                    <PhaseStepper
                      currentPhase={project.currentPhase}
                      readonly
                    />
                    <p className="text-xs text-muted-foreground mt-3">
                      {daysSince(project.startDate)} dias em cultivo
                    </p>
                  </motion.div>
                </Link>
              ))}
            </div>
          )}
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-foreground mb-5">
            Guia SCROG
          </h2>
          <Tabs defaultValue="beginner">
            <TabsList className="mb-6" data-ocid="guide.tab">
              <TabsTrigger value="beginner" data-ocid="guide.tab">
                Guia Iniciante
              </TabsTrigger>
              <TabsTrigger value="advanced" data-ocid="guide.tab">
                Técnicas Avançadas
              </TabsTrigger>
            </TabsList>
            <TabsContent value="beginner">
              <BeginnerGuide />
            </TabsContent>
            <TabsContent value="advanced">
              <AdvancedGuide tips={EXPERT_TIPS} />
            </TabsContent>
          </Tabs>
        </section>

        <section>
          <h2 className="font-display text-xl font-bold text-foreground mb-5">
            Monitor de Ambiente
          </h2>
          <div className="bg-secondary rounded-2xl border border-border p-5">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <EnvStat
                icon={<Thermometer className="w-5 h-5 text-orange-400" />}
                label="Temperatura"
                value="24°C"
                ideal="22–28°C"
                status="ok"
              />
              <EnvStat
                icon={<Droplets className="w-5 h-5 text-blue-400" />}
                label="Umidade"
                value="62%"
                ideal="50–70%"
                status="ok"
              />
              <EnvStat
                icon={<Sun className="w-5 h-5 text-yellow-400" />}
                label="Fotoperíodo"
                value="18/6"
                ideal="Vegetativo"
                status="ok"
              />
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

function EnvStat({
  icon,
  label,
  value,
  ideal,
  status,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  ideal: string;
  status: "ok" | "warn" | "error";
}) {
  return (
    <div className="flex items-center gap-4 p-4 rounded-xl bg-muted">
      <div className="p-2 rounded-lg bg-background/40">{icon}</div>
      <div className="flex-1">
        <p className="text-xs text-muted-foreground">{label}</p>
        <p className="font-display font-bold text-foreground text-xl">
          {value}
        </p>
        <p className="text-xs text-muted-foreground">Ideal: {ideal}</p>
      </div>
      <div
        className={[
          "w-2.5 h-2.5 rounded-full",
          status === "ok"
            ? "bg-green-400"
            : status === "warn"
              ? "bg-yellow-400"
              : "bg-red-400",
        ].join(" ")}
      />
    </div>
  );
}

function GuideCard({
  icon,
  title,
  content,
}: { icon: React.ReactNode; title: string; content: string }) {
  return (
    <div className="bg-secondary rounded-2xl p-5 border border-border">
      <div className="flex items-center gap-2 mb-3">
        <div className="w-8 h-8 rounded-lg bg-accent/20 flex items-center justify-center text-accent">
          {icon}
        </div>
        <h3 className="font-semibold text-foreground">{title}</h3>
      </div>
      <p className="text-sm text-muted-foreground leading-relaxed">{content}</p>
    </div>
  );
}

function TechCard({
  title,
  description,
}: { title: string; description: string }) {
  return (
    <div className="card-light rounded-xl p-4">
      <h4 className="font-display font-bold text-card-foreground mb-2">
        {title}
      </h4>
      <p className="text-sm text-muted-foreground leading-relaxed">
        {description}
      </p>
    </div>
  );
}

function BeginnerGuide() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <GuideCard
        icon={<Grid3X3 className="w-5 h-5" />}
        title="O que é SCROG?"
        content="SCROG (Screen of Green) é uma técnica de treinamento que usa uma rede horizontal para guiar o crescimento da planta. Em vez de crescer verticalmente, os galhos são entrelaçados na rede durante a fase vegetativa, criando um dossel plano onde cada broto se torna uma flor principal."
      />
      <GuideCard
        icon={<Sprout className="w-5 h-5" />}
        title="Dominância Apical"
        content="O segredo do SCROG está na manipulação da dominância apical. Ao dobrar o topo principal sob a rede, as auxinas são redistribuídas para os galhos laterais, transformando cada um em um topo principal independente. Isso multiplica sua produção sem aumentar o número de plantas."
      />
      <GuideCard
        icon={<Scissors className="w-5 h-5" />}
        title="Montagem da Rede"
        content="Monte a rede a 20–40 cm acima dos vasos. Use quadrados de 5–10 cm. Fixe firmemente nas laterais da estufa com abraçadeiras de nylon. A rede deve ficar bem esticada e nivelada. Inicie o florescimento quando 70–80% da rede estiver preenchida."
      />
      <GuideCard
        icon={<Zap className="w-5 h-5" />}
        title="Passo a Passo"
        content="1. Faça o Topping após 5–6 nós. 2. Deixe crescer até os topos passarem 5–10 cm pela rede. 3. Faça o 'tuck' (entrelaçamento) dos galhos. 4. Espalhe do centro para as bordas. 5. Faça lollipopping nos galhos inferiores. 6. Floresça com 70–80% da rede preenchida."
      />
    </div>
  );
}

function AdvancedGuide({ tips }: { tips: string[] }) {
  return (
    <div className="space-y-6">
      <div className="card-light rounded-2xl p-6">
        <h3 className="font-display font-bold text-base text-card-foreground mb-4">
          SCROG vs. SOG — Comparativo Rápido
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left pb-3 text-card-foreground font-semibold">
                  Critério
                </th>
                <th className="text-left pb-3 text-accent font-semibold">
                  SCROG
                </th>
                <th className="text-left pb-3 text-blue-600 font-semibold">
                  SOG
                </th>
              </tr>
            </thead>
            <tbody>
              {[
                ["Nº de Plantas", "1–4 por m²", "6–25+ por m²"],
                ["Tempo Vegetativo", "Longo (treino)", "Curto"],
                ["Técnica", "Rede + entrelaçamento", "Mínimo treinamento"],
                ["Foco", "Qualidade por planta", "Velocidade e volume"],
                [
                  "Ideal para",
                  "Menos plantas, genéticas específicas",
                  "Muitos clones, colheita rápida",
                ],
              ].map(([c, s, g]) => (
                <tr key={c} className="border-b border-border/50">
                  <td className="py-2.5 font-medium text-card-foreground">
                    {c}
                  </td>
                  <td className="py-2.5 text-muted-foreground">{s}</td>
                  <td className="py-2.5 text-muted-foreground">{g}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <TechCard
          title="Topping"
          description="Corte o broto principal acima do 4º–5º nó para criar dois novos topos. Combine com SCROG para multiplicar flores exponencialmente."
        />
        <TechCard
          title="FIM"
          description="Variação do topping onde apenas 75% do broto apical é removido, resultando em 4 topos ao invés de 2. Menos estresse para a planta."
        />
        <TechCard
          title="LST"
          description="Use amarras suaves para dobrar galhos antes de chegarem à rede. Acelera o preenchimento e reduz o estresse. Combina perfeitamente com SCROG."
        />
      </div>
      <div className="card-light rounded-2xl p-6">
        <h3 className="font-display font-bold text-base text-card-foreground mb-4">
          Dicas de Especialista
        </h3>
        <ul className="space-y-3">
          {tips.map((tip, i) => (
            <li key={tip} className="flex gap-3 text-sm text-muted-foreground">
              <span className="text-accent font-bold mt-0.5 shrink-0">
                {i + 1}.
              </span>
              <span>{tip}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
