import { ArrowDownRight, ArrowUpRight, BrainCircuit, FlaskConical, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";

const badges = [
  { image: "badge1.png", alt: "Certificación Scrum Foundation Professional (SFPC)" },
  { image: "badge2.png", alt: "Certificado Profesional en Inteligencia Artificial (CAIPC)" },
  { image: "badge3.png", alt: "Programa Ciencia de Datos - Nivel avanzado" },
  { image: "badge4.png", alt: "Academy Accreditation - Databricks Fundamentals" },
];

export function Hero() {
  return (
    <section id="home" className="dashboard-grid relative overflow-hidden border-b border-border pt-[72px]">
      <div className="pointer-events-none absolute -right-48 -top-40 h-[650px] w-[650px] rounded-full bg-primary/10 blur-[120px]" aria-hidden="true" />
      <div className="site-container relative grid min-h-[min(780px,calc(100svh-72px))] items-center gap-12 py-16 lg:grid-cols-[minmax(0,1.15fr)_minmax(360px,0.85fr)] lg:gap-16 lg:py-24">
        <div>
          <h1 className="max-w-[750px] text-[clamp(3.25rem,7vw,6.75rem)] font-extrabold leading-[1.02] tracking-[-0.07em]">
            Alejandro<br /><span className="text-primary">Molina</span> Marriott<span className="text-primary">.</span>
          </h1>
          <p lang="en" className="mono mt-7 text-sm font-medium uppercase tracking-[0.13em] text-foreground/90 sm:text-base">Economist &amp; Data Scientist</p>
          <p className="mt-6 max-w-xl text-base leading-8 text-muted-foreground sm:text-lg">
            Desarrollo modelos predictivos y soluciones de machine learning para resolver
            problemas de riesgo financiero y transformar datos en decisiones estratégicas.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Button asChild size="lg" className="rounded-xl font-bold"><a href="#projects">Ver mi trabajo <ArrowUpRight aria-hidden="true" /></a></Button>
            <Button asChild variant="outline" size="lg" className="rounded-xl font-bold"><a href="#contact">Contacto <ArrowDownRight aria-hidden="true" /></a></Button>
          </div>
        </div>

        <div className="dashboard-panel relative overflow-hidden p-5 sm:p-7 lg:rotate-1">
          <div className="mono flex items-center justify-between border-b border-border pb-5 text-[10px] uppercase tracking-[0.16em] text-muted-foreground sm:text-xs">
            <span>Perfil / 01</span><span className="flex items-center gap-2 text-primary"><span className="h-1.5 w-1.5 rounded-full bg-primary" /> Datos &amp; estrategia</span>
          </div>
          <div className="grid gap-3 border-b border-border py-6 sm:grid-cols-3">
            <div className="flex items-center gap-3 rounded-xl border border-border bg-background/50 p-3 sm:flex-col sm:items-start">
              <BrainCircuit className="h-5 w-5 text-primary" aria-hidden="true" /><span className="mono text-xs text-foreground">Machine Learning<br className="hidden sm:block" /> &amp; IA</span>
            </div>
            <div className="flex items-center gap-3 rounded-xl border border-border bg-background/50 p-3 sm:flex-col sm:items-start">
              <TrendingUp className="h-5 w-5 text-primary" aria-hidden="true" /><span className="mono text-xs text-foreground">Modelos de<br className="hidden sm:block" /> riesgo</span>
            </div>
            <div className="flex items-center gap-3 rounded-xl border border-border bg-background/50 p-3 sm:flex-col sm:items-start">
              <FlaskConical className="h-5 w-5 text-primary" aria-hidden="true" /><span className="mono text-xs text-foreground">Ciencia de<br className="hidden sm:block" /> datos</span>
            </div>
          </div>
          <div className="mono mb-5 mt-6 text-[10px] uppercase tracking-[0.16em] text-muted-foreground sm:text-xs">Certificaciones</div>
          <div className="grid grid-cols-4 gap-2 sm:gap-3">
            {badges.map(({ image, alt }) => (
              <div key={image} className="flex aspect-square items-center justify-center rounded-xl border border-border bg-white p-2 sm:p-3">
                <img src={`https://molinamarriott.github.io/images/${image}`} alt={alt} className="max-h-full max-w-full object-contain" />
              </div>
            ))}
          </div>
          <div className="mono mt-6 text-right text-[10px] uppercase tracking-widest text-muted-foreground">04 / Credenciales</div>
        </div>
      </div>
      <div className="border-t border-border/70 bg-card/50">
        <div className="site-container flex flex-col gap-4 py-5 sm:flex-row sm:items-center sm:gap-6">
          <h2 className="shrink-0 border-l-2 border-primary pl-3 text-sm font-bold text-foreground">Áreas de trabajo</h2>
          <ul className="flex flex-wrap gap-2">
            <li className="mono rounded-full border border-border bg-background px-3 py-2 text-[11px] text-muted-foreground">Machine Learning &amp; IA</li>
            <li className="mono rounded-full border border-border bg-background px-3 py-2 text-[11px] text-muted-foreground">Modelos de riesgo</li>
            <li className="mono rounded-full border border-border bg-background px-3 py-2 text-[11px] text-muted-foreground">Ciencia de datos</li>
          </ul>
        </div>
      </div>
    </section>
  );
}