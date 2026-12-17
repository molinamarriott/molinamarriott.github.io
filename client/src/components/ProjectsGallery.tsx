import { ArrowUpRight } from "lucide-react";

const staticProjects = [
  { title: "Sankey Chart del PyG del Banco Pichincha", alt: "Sankey Chart - Banco Pichincha", image: "data-visualization1.png" },
  { title: "Sankey Chart del PyG del Produbanco", alt: "Sankey Chart - Produbanco", image: "data-visualization2.png" },
  { title: "Evolución de la deuda en países sudamericanos", alt: "Evolución de deuda en países sudamericanos", image: "data-visualization3.png" },
  { title: "Relación tasas de la FED y depósitos a plazo", alt: "Relación tasas FED y depósitos", image: "data-visualization4.png" },
];

const interactiveProjects = [
  { title: "Mapa Interactivo - Principales Exportaciones", id: "15385663", type: "flourish-map", height: "lg:h-[720px]" },
  { title: "Principales Bancos", id: "12428919", type: "", height: "" },
  { title: "Depósitos Provincias", id: "12694253", type: "", height: "lg:h-[720px]" },
];

export function ProjectsGallery() {
  return (
    <section id="projects" className="border-b border-border py-20 sm:py-28 lg:py-32">
      <div className="site-container">
        <div className="mb-12 flex flex-col justify-between gap-6 border-b border-border pb-10 lg:flex-row lg:items-end">
          <div>
            <p className="section-kicker">02 / Portafolio</p>
            <h2 className="section-heading">Portfolio de Visualizaciones<span className="text-primary">.</span></h2>
          </div>
          <p className="mono max-w-sm text-xs leading-6 text-muted-foreground">Visualizaciones estáticas e interactivas. Selecciona cada gráfico para verlo en tamaño completo.</p>
        </div>

        <div className="mb-7 flex items-center gap-4"><span className="mono text-xs text-primary">01—04</span><h3 className="text-lg font-bold">Visualizaciones Estáticas</h3><span className="h-px flex-1 bg-border" /></div>
        <div className="grid gap-5 md:grid-cols-2 lg:gap-6">
          {staticProjects.map(({ title, alt, image }, index) => {
            const url = `https://molinamarriott.github.io/images/${image}`;
            return (
              <article key={image} className={`dashboard-panel group overflow-hidden ${index === 0 ? "md:col-span-2" : ""}`}>
                <a href={url} target="_blank" rel="noopener noreferrer" aria-label={`Ver tamaño completo: ${title}`} className="block overflow-hidden bg-white p-3 sm:p-6">
                  <img src={url} alt={alt} loading="lazy" decoding="async" className={`mx-auto w-full object-contain transition-transform duration-500 group-hover:scale-[1.02] ${index === 0 ? "max-h-[570px]" : "h-56 sm:h-72 lg:h-80"}`} />
                </a>
                <div className="flex items-start justify-between gap-4 p-5 sm:p-6">
                  <div className="min-w-0"><span className="mono text-xs text-primary">FIG. 0{index + 1}</span><h4 className="mt-2 text-base font-bold leading-snug sm:text-lg">{title}</h4></div>
                  <a href={url} target="_blank" rel="noopener noreferrer" aria-label={`Ver tamaño completo: ${title}`} className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border text-primary transition-colors hover:bg-accent"><ArrowUpRight aria-hidden="true" /></a>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mb-7 mt-20 flex items-center gap-4"><span className="mono text-xs text-primary">05—07</span><h3 className="text-lg font-bold">Visualizaciones Interactivas</h3><span className="h-px flex-1 bg-border" /></div>
        <div className="grid gap-6">
          {interactiveProjects.map(({ title, id, type, height }, index) => {
            const url = `https://flo.uri.sh/visualisation/${id}/embed`;
            return (
              <article key={id} className="dashboard-panel overflow-hidden">
                <div className="flex flex-col gap-3 border-b border-border p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
                  <div className="flex items-center gap-4"><span className="mono text-xs text-primary">FIG. 0{index + 5}</span><h4 className="text-base font-bold sm:text-lg">{title}</h4></div>
                  <a href={url} target="_blank" rel="noopener noreferrer" className="dashboard-link shrink-0" aria-label={`Abrir visualización: ${title}`}>Abrir visualización <ArrowUpRight className="h-4 w-4" aria-hidden="true" /></a>
                </div>
                <div className="bg-white p-2 sm:p-5">
                  <div className={`flourish-embed ${type}`} data-src={`visualisation/${id}`}>
                    <iframe src={url} title={title} loading="lazy" className={`block h-[clamp(420px,120vw,540px)] w-full border-0 sm:h-[600px] ${height}`} />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}