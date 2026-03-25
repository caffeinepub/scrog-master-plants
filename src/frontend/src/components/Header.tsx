import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { useQueryClient } from "@tanstack/react-query";
import { Link, useRouter } from "@tanstack/react-router";
import { ChevronDown, Leaf, LogIn, LogOut, Search } from "lucide-react";
import { useState } from "react";
import { useInternetIdentity } from "../hooks/useInternetIdentity";
import { useGetCallerUserProfile } from "../hooks/useQueries";

export default function Header() {
  const [search, setSearch] = useState("");
  const router = useRouter();
  const { login, clear, loginStatus, identity } = useInternetIdentity();
  const queryClient = useQueryClient();
  const isAuthenticated = !!identity;
  const { data: profile } = useGetCallerUserProfile();

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (search.trim()) {
      router.navigate({ to: "/guia", search: { q: search.trim() } as any });
    }
  };

  const handleAuth = async () => {
    if (isAuthenticated) {
      await clear();
      queryClient.clear();
    } else {
      try {
        await login();
      } catch (error: any) {
        if (error.message === "User is already authenticated") {
          await clear();
          setTimeout(() => login(), 300);
        }
      }
    }
  };

  const displayName =
    profile?.name ||
    (identity ? `${identity.getPrincipal().toString().slice(0, 8)}...` : "");
  const initials = profile?.name ? profile.name.slice(0, 2).toUpperCase() : "?";

  return (
    <header className="sticky top-0 z-50">
      <div className="bg-secondary/95 backdrop-blur border-b border-border">
        <div className="max-w-6xl mx-auto px-4 h-14 flex items-center gap-6">
          <Link
            to="/"
            className="flex items-center gap-2 shrink-0"
            data-ocid="nav.link"
          >
            <div className="w-7 h-7 rounded bg-accent flex items-center justify-center">
              <Leaf className="w-4 h-4 text-accent-foreground" />
            </div>
            <span className="font-display font-bold text-foreground text-lg tracking-tight">
              SCROG <span className="text-accent">Master</span>
            </span>
          </Link>
          <nav className="hidden md:flex items-center gap-1 flex-1">
            <Link
              to="/"
              className="px-3 py-1.5 text-sm text-muted-foreground hover:text-foreground rounded-md transition-colors"
              activeProps={{ className: "text-foreground bg-muted" }}
              data-ocid="nav.link"
            >
              Início
            </Link>
            <Link
              to="/guia"
              className="px-3 py-1.5 text-sm text-muted-foreground hover:text-foreground rounded-md transition-colors"
              activeProps={{ className: "text-foreground bg-muted" }}
              data-ocid="nav.link"
            >
              Guia
            </Link>
            <Link
              to="/projetos"
              className="px-3 py-1.5 text-sm text-muted-foreground hover:text-foreground rounded-md transition-colors"
              activeProps={{ className: "text-foreground bg-muted" }}
              data-ocid="nav.link"
            >
              Projetos
            </Link>
            <Link
              to="/equipamentos"
              className="px-3 py-1.5 text-sm text-muted-foreground hover:text-foreground rounded-md transition-colors"
              activeProps={{ className: "text-foreground bg-muted" }}
              data-ocid="nav.link"
            >
              Equipamentos
            </Link>
          </nav>
          <div className="ml-auto">
            {isAuthenticated ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="flex items-center gap-2"
                    data-ocid="nav.dropdown_menu"
                  >
                    <Avatar className="w-6 h-6">
                      <AvatarFallback className="text-xs bg-accent text-accent-foreground">
                        {initials}
                      </AvatarFallback>
                    </Avatar>
                    <span className="text-sm hidden sm:inline">
                      {displayName}
                    </span>
                    <ChevronDown className="w-3.5 h-3.5 opacity-60" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={handleAuth} data-ocid="nav.button">
                    <LogOut className="w-4 h-4 mr-2" /> Sair
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Button
                size="sm"
                onClick={handleAuth}
                disabled={loginStatus === "logging-in"}
                className="bg-accent text-accent-foreground hover:bg-accent/90"
                data-ocid="nav.button"
              >
                <LogIn className="w-4 h-4 mr-1.5" />
                {loginStatus === "logging-in" ? "Entrando..." : "Entrar"}
              </Button>
            )}
          </div>
        </div>
      </div>
      <div className="wood-texture py-3 border-b border-wood-dark">
        <div className="max-w-6xl mx-auto px-4">
          <form onSubmit={handleSearch} className="flex gap-2 max-w-xl">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-wood-foreground/60" />
              <Input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Buscar planta no banco de dados..."
                className="pl-9 bg-background/20 border-wood-dark/50 text-wood-foreground placeholder:text-wood-foreground/60 focus:bg-background/30"
                data-ocid="header.search_input"
              />
            </div>
            <Button
              type="submit"
              size="sm"
              className="bg-primary text-primary-foreground hover:bg-primary/90 px-4"
              data-ocid="header.submit_button"
            >
              Buscar
            </Button>
          </form>
        </div>
      </div>
    </header>
  );
}
