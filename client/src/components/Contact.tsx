import { ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";

export function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden py-20 sm:py-28 lg:py-32">
      <div className="pointer-events-none absolute -bottom-64 -left-40 h-[600px] w-[600px] rounded-full bg-primary/10 blur-[140px]" aria-hidden="true" />
      <div className="site-container relative">
        <p className="section-kicker">03 / Conexión</p>
        <h2 className="section-heading">Contacto<span className="text-primary">.</span></h2>

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.3fr_0.7fr]">
          <a href="mailto:aamolinamarriott@outlook.com" className="dashboard-panel group flex min-w-0 flex-col justify-between gap-12 p-8 transition-colors hover:border-primary sm:p-12 lg:min-h-80 lg:p-14">
            <div className="flex items-start justify-between gap-4"><span className="mono text-xs uppercase tracking-widest text-muted-foreground">Email / Canal directo</span><ArrowUpRight className="h-7 w-7 shrink-0 text-primary transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" aria-hidden="true" /></div>
            <div><Mail className="mb-6 h-7 w-7 text-primary" aria-hidden="true" /><span className="block break-all text-xl font-extrabold tracking-tight text-foreground sm:text-3xl lg:text-4xl">aamolinamarriott@outlook.com</span></div>
          </a>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            <a href="https://www.linkedin.com/in/alemolinamarriott/" target="_blank" rel="noopener noreferrer" className="dashboard-panel group flex min-w-0 flex-col justify-between gap-8 p-6 transition-colors hover:border-primary sm:p-8">
              <span className="flex items-center justify-between"><Linkedin className="h-6 w-6 text-primary" aria-hidden="true" /><ArrowUpRight className="h-5 w-5 text-primary transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" aria-hidden="true" /></span>
              <span className="min-w-0 break-all text-sm font-bold sm:text-base">linkedin.com/in/alemolinamarriott</span>
            </a>
            <a href="https://github.com/molinamarriott" target="_blank" rel="noopener noreferrer" className="dashboard-panel group flex min-w-0 flex-col justify-between gap-8 p-6 transition-colors hover:border-primary sm:p-8">
              <span className="flex items-center justify-between"><Github className="h-6 w-6 text-primary" aria-hidden="true" /><ArrowUpRight className="h-5 w-5 text-primary transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" aria-hidden="true" /></span>
              <span className="min-w-0 break-all text-sm font-bold sm:text-base">github.com/molinamarriott</span>
            </a>
          </div>
        </div>
        <footer className="mono mt-20 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-6 text-xs text-muted-foreground"><span>Alejandro Molina Marriott</span><a href="#home" className="transition-colors hover:text-primary">Volver arriba ↑</a></footer>
      </div>
    </section>
  );
}