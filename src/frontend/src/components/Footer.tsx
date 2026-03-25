import { Github, Instagram, Leaf, Youtube } from "lucide-react";

export default function Footer() {
  const year = new Date().getFullYear();
  const utmUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`;
  return (
    <footer className="bg-secondary border-t border-border mt-16">
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-6 h-6 rounded bg-accent flex items-center justify-center">
                <Leaf className="w-3.5 h-3.5 text-accent-foreground" />
              </div>
              <span className="font-display font-bold text-foreground">
                SCROG Master
              </span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              A plataforma definitiva para cultivadores que dominam a técnica
              SCROG.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-foreground mb-3 text-sm">
              Produto
            </h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <a
                  href="/guia"
                  className="hover:text-foreground transition-colors"
                >
                  Guia SCROG
                </a>
              </li>
              <li>
                <a
                  href="/projetos"
                  className="hover:text-foreground transition-colors"
                >
                  Meus Projetos
                </a>
              </li>
              <li>
                <a
                  href="/equipamentos"
                  className="hover:text-foreground transition-colors"
                >
                  Equipamentos
                </a>
              </li>
              <li>
                <a href="/" className="hover:text-foreground transition-colors">
                  Dashboard
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-foreground mb-3 text-sm">
              Suporte
            </h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <span className="cursor-default">Documentação</span>
              </li>
              <li>
                <span className="cursor-default">Comunidade</span>
              </li>
              <li>
                <span className="cursor-default">Contato</span>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-foreground mb-3 text-sm">
              Siga-nos
            </h3>
            <div className="flex gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground transition-colors"
                aria-label="Youtube"
              >
                <Youtube className="w-5 h-5" />
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground transition-colors"
                aria-label="Github"
              >
                <Github className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
        <div className="mt-10 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-muted-foreground">
          <p>
            © {year}. Feito com ❤️ usando{" "}
            <a
              href={utmUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-foreground underline underline-offset-2"
            >
              caffeine.ai
            </a>
          </p>
          <div className="flex gap-4">
            <span className="cursor-default">Privacidade</span>
            <span className="cursor-default">Termos</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
