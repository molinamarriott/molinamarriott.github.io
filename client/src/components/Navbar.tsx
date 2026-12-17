import { useState } from "react";
import { Menu, Moon, Sun, ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { useDarkMode } from "@/contexts/DarkModeContext";

const links = [
  { label: "Inicio", href: "#home" },
  { label: "Proyectos", href: "#projects" },
  { label: "Currículum", href: "#resume" },
  { label: "Contacto", href: "#contact" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { isDarkMode, toggleDarkMode } = useDarkMode();

  return (
    <nav aria-label="Navegación principal" className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background/95 backdrop-blur-xl">
      <div className="site-container flex h-[72px] items-center justify-between gap-4">
        <a href="#home" className="flex shrink-0 items-center gap-3 font-extrabold tracking-tight" aria-label="Alejandro Molina, ir al inicio">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-sm text-primary-foreground">AM</span>
          <span className="hidden text-sm sm:inline">ALEJANDRO MOLINA<span className="text-primary">.</span></span>
        </a>

        <div className="hidden items-center gap-7 lg:flex">
          {links.slice(0, 3).map(({ label, href }) => (
            <a key={href} href={href} className="mono text-xs uppercase tracking-wider text-muted-foreground transition-colors hover:text-foreground">
              {label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <Button variant="ghost" size="icon" onClick={toggleDarkMode} aria-label={isDarkMode ? "Activar modo claro" : "Activar modo oscuro"}>
            {isDarkMode ? <Sun className="h-5 w-5" aria-hidden="true" /> : <Moon className="h-5 w-5" aria-hidden="true" />}
          </Button>
          <Button asChild size="sm" className="hidden rounded-lg font-bold sm:inline-flex">
            <a href="#contact">Contacto <ArrowUpRight aria-hidden="true" /></a>
          </Button>
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" size="icon" className="lg:hidden" aria-label="Abrir menú">
                <Menu aria-hidden="true" />
              </Button>
            </SheetTrigger>
            <SheetContent aria-describedby={undefined} className="border-border bg-background">
              <SheetTitle className="mono text-sm uppercase tracking-widest text-primary">Navegación</SheetTitle>
              <div className="mt-10 flex flex-col divide-y divide-border">
                {links.map(({ label, href }, index) => (
                  <a key={href} href={href} onClick={() => setIsOpen(false)} className="flex items-center gap-4 py-5 text-xl font-bold transition-colors hover:text-primary">
                    <span className="mono text-xs text-primary">0{index + 1}</span>{label}
                  </a>
                ))}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}