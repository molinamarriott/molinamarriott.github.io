import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Briefcase, GraduationCap, Award, Globe } from "lucide-react";

export function Resume() {
  return (
    <section id="resume" className="dashboard-grid border-b border-border py-20 sm:py-28 lg:py-32">
      <div className="site-container">
        <div className="mb-12 border-b border-border pb-10">
          <p className="section-kicker">01 / Trayectoria</p>
          <h2 className="section-heading">Curriculum<span className="text-primary">.</span></h2>
        </div>

          <div className="grid gap-6 lg:grid-cols-12">
            <Card className="dashboard-panel min-w-0 lg:col-span-12">
              <CardHeader className="border-b border-border p-6 sm:p-8">
                <CardTitle className="flex items-center gap-3 text-xl sm:text-2xl">
                  <Briefcase className="h-5 w-5 text-primary" aria-hidden="true" />
                  Experiencia Profesional
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 sm:p-8">
                <div>
                  <div className="relative border-l border-border py-6 pl-6 first:pt-0 last:pb-0 before:absolute before:-left-[5px] before:top-8 first:before:top-2 before:h-2 before:w-2 before:rounded-full before:bg-primary">
                    <h4 className="text-xl font-bold sm:text-2xl">Especialista en Business Intelligence</h4>
                    <p className="mono mt-2 text-sm leading-relaxed text-primary">Nov 2025 - Presente | Novomatic</p>
                    <ul className="mt-3 list-disc space-y-2 pl-5 text-base leading-8 text-muted-foreground">
                      <li>Desarrollo e implementación de soluciones de inteligencia de negocios para la toma de decisiones estratégicas.</li>
                      <li>Creación de dashboards interactivos y reportes analíticos para diferentes áreas de la organización.</li>
                      <li>Automatización de procesos de análisis de datos y generación de informes.</li>
                    </ul>
                  </div>
                  <div className="relative border-l border-border py-6 pl-6 first:pt-0 last:pb-0 before:absolute before:-left-[5px] before:top-8 before:h-2 before:w-2 before:rounded-full before:bg-primary">
                    <h4 className="text-xl font-bold sm:text-2xl">Especialista Senior de Metodologías y Modelos de Riesgos</h4>
                    <p className="mono mt-2 text-sm leading-relaxed text-primary">Abr 2023 - Sep 2025 | Banco Guayaquil</p>
                    <ul className="mt-3 list-disc space-y-2 pl-5 text-base leading-8 text-muted-foreground">
                      <li>Lideré la creación de un sistema de modelos predictivos de morosidad de corto plazo para el diseño de estrategias de cobranza.</li>
                      <li>Lideré un proyecto de creación de un sistema de provisión bajo la normativa IFRS9 para la cartera comercial.</li>
                      <li>Diseñé esquemas de backtesting para evaluar el desempeño y la estabilidad en producción de productos analíticos.</li>
                    </ul>
                  </div>
                  <div className="relative border-l border-border py-6 pl-6 first:pt-0 last:pb-0 before:absolute before:-left-[5px] before:top-8 before:h-2 before:w-2 before:rounded-full before:bg-primary">
                    <h4 className="text-xl font-bold sm:text-2xl">Especialista de Metodologías y Modelos de Riesgos</h4>
                    <p className="mono mt-2 text-sm leading-relaxed text-primary">Oct 2021 - Abr 2023 | Banco Guayaquil</p>
                    <ul className="mt-3 list-disc space-y-2 pl-5 text-base leading-8 text-muted-foreground">
                      <li>Utilización de tecnologías de Big Data como SparklyR, PySpark, Hive, R Studio Server, etc.</li>
                      <li>Desarrollo de modelos de colocación y probabilidad de default con técnicas y algoritmos de machine learning.</li>
                    </ul>
                  </div>
                  <div className="relative border-l border-border py-6 pl-6 first:pt-0 last:pb-0 before:absolute before:-left-[5px] before:top-8 before:h-2 before:w-2 before:rounded-full before:bg-primary">
                    <h4 className="text-xl font-bold sm:text-2xl">Consultor (IFRS 9)</h4>
                    <p className="mono mt-2 text-sm leading-relaxed text-primary">Jul 2022 - Feb 2023 | BANISI, S.A.</p>
                    <ul className="mt-3 list-disc space-y-2 pl-5 text-base leading-8 text-muted-foreground">
                      <li>Desarrollo de sistemas de provisión conforme a la normativa NIIF9 para asegurar el cumplimiento regulatorio.</li>
                      <li>Diseño de metodologías de backtesting para evaluar la eficacia y fiabilidad de modelos analíticos en producción.</li>
                    </ul>
                  </div>
                  <div className="relative border-l border-border py-6 pl-6 first:pt-0 last:pb-0 before:absolute before:-left-[5px] before:top-8 before:h-2 before:w-2 before:rounded-full before:bg-primary">
                    <h4 className="text-xl font-bold sm:text-2xl">Ayudante de investigación</h4>
                    <p className="mono mt-2 text-sm leading-relaxed text-primary">Sep 2019 - Feb 2020 | ESPOL</p>
                    <ul className="mt-3 list-disc space-y-2 pl-5 text-base leading-8 text-muted-foreground">
                      <li>Análisis de bases de datos y desarrollo de revisiones literarias</li>
                      <li>Estimación de modelos econométricos mediante Stata y R</li>
                      <li>Presentación de reporte de resultados de modelos econométricos</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="dashboard-panel min-w-0 lg:col-span-12">
              <CardHeader className="border-b border-border p-6 sm:p-8">
                <CardTitle className="flex items-center gap-3 text-xl sm:text-2xl">
                  <GraduationCap className="h-5 w-5 text-primary" aria-hidden="true" />
                  Educación
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 sm:p-8">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="flex min-w-0 items-center gap-4 rounded-xl border border-border p-5">
                    <img
                      src="https://www.universidata.es/sites/default/files/styles/group_medium/public/uam_0.png"
                      alt="Universidad Autónoma de Madrid"
                      className="h-14 w-14 shrink-0 rounded-lg bg-white p-1 object-contain"
                    />
                    <div className="min-w-0">
                      <h4 className="text-lg font-bold sm:text-xl">Master's degree, Economics</h4>
                      <p className="mono mt-2 text-sm leading-relaxed text-muted-foreground">Sep 2025 - Presente | Universidad Autónoma de Madrid</p>
                    </div>
                  </div>
                  <div className="flex min-w-0 items-center gap-4 rounded-xl border border-border p-5">
                    <img
                      src="https://molinamarriott.github.io/images/uniandes-logo.png"
                      alt="Universidad de Los Andes"
                      className="h-14 w-14 shrink-0 rounded-lg bg-white p-1 object-contain"
                    />
                    <div className="min-w-0">
                      <h4 className="text-lg font-bold sm:text-xl">Master's degree, Data Intelligence and Analytics</h4>
                      <p className="mono mt-2 text-sm leading-relaxed text-muted-foreground">Ene 2023 - Jul 2025 | Universidad de Los Andes - Colombia</p>
                    </div>
                  </div>
                  <div className="flex min-w-0 items-center gap-4 rounded-xl border border-border p-5">
                    <img
                      src="https://molinamarriott.github.io/images/tecmonterrey-logo.png"
                      alt="Tecnológico de Monterrey"
                      className="h-14 w-14 shrink-0 rounded-lg bg-white p-1 object-contain"
                    />
                    <div className="min-w-0">
                      <h4 className="text-lg font-bold sm:text-xl">Diplomatura, Data Science and Artificial Intelligence</h4>
                      <p className="mono mt-2 text-sm leading-relaxed text-muted-foreground">Feb 2023 - Sep 2023 | Tecnológico de Monterrey</p>
                    </div>
                  </div>
                  <div className="flex min-w-0 items-center gap-4 rounded-xl border border-border p-5">
                    <img
                      src="https://molinamarriott.github.io/images/espol-logo.png"
                      alt="ESPOL"
                      className="h-14 w-14 shrink-0 rounded-lg bg-white p-1 object-contain"
                    />
                    <div className="min-w-0">
                      <h4 className="text-lg font-bold sm:text-xl">Bachelor's degree, Economics</h4>
                      <p className="mono mt-2 text-sm leading-relaxed text-muted-foreground">Ene 2016 - Dic 2021 | Escuela Superior Politécnica del Litoral</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="dashboard-panel min-w-0 lg:col-span-7">
              <CardHeader className="border-b border-border p-6 sm:p-8">
                <CardTitle className="flex items-center gap-3 text-xl sm:text-2xl">
                  <Award className="h-5 w-5 text-primary" aria-hidden="true" />
                  Certificaciones y Habilidades
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 sm:p-8">
                <div className="space-y-8">
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3">
                    <div className="mono rounded-lg border border-border bg-background/50 p-3 text-center text-sm">Python</div>
                    <div className="mono rounded-lg border border-border bg-background/50 p-3 text-center text-sm">R</div>
                    <div className="mono rounded-lg border border-border bg-background/50 p-3 text-center text-sm">SQL</div>
                    <div className="mono rounded-lg border border-border bg-background/50 p-3 text-center text-sm">PySpark</div>
                    <div className="mono rounded-lg border border-border bg-background/50 p-3 text-center text-sm">Scikit-learn</div>
                    <div className="mono rounded-lg border border-border bg-background/50 p-3 text-center text-sm">Stata</div>
                  </div>
                  <div>
                    <p className="mono mb-4 text-sm font-semibold uppercase tracking-widest text-primary">Certificaciones:</p>
                    <ul className="list-disc space-y-3 pl-5 text-base leading-8 text-muted-foreground">
                      <li>Scrum Foundation Professional Certification - SFPC™ (Oct 2024)</li>
                      <li>Programa Ciencia de Datos - Nivel avanzado (Nov 2024)</li>
                      <li>Academy Accreditation - Databricks Fundamentals (Dic 2024)</li>
                      <li>Artificial Intelligence Professional Certificate - CAIPC™ (Feb 2023)</li>
                      <li>Machine Learning y Deep Learning con Python (Feb 2023)</li>
                      <li>Data Analyst in SQL (Oct 2022)</li>
                      <li>SQL Fundamentals Track (Dic 2021)</li>
                      <li>Big Data with R Track (Dic 2021)</li>
                    </ul>
                  </div>
                  <div>
                    <p className="mono mb-4 text-sm font-semibold uppercase tracking-widest text-primary">Premios:</p>
                    <ul className="list-disc space-y-3 pl-5 text-base leading-8 text-muted-foreground">
                      <li>Primer lugar en el Hackathon del Comité Latinoamericano de Auditoría Interna y Evaluación de Riesgos (2025)</li>
                      <li>Tercer lugar en el concurso de investigación Corsino Cardenas (2022)</li>
                      <li>Segundo lugar en el Hackaton PyWeekend ESPOL (2018)</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="dashboard-panel min-w-0 lg:col-span-5">
              <CardHeader className="border-b border-border p-6 sm:p-8">
                <CardTitle className="flex items-center gap-3 text-xl sm:text-2xl">
                  <Globe className="h-5 w-5 text-primary" aria-hidden="true" />
                  Idiomas
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6 sm:p-8">
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="mono rounded-lg border border-border bg-background/50 p-4 text-center text-sm">Español (Nativo)</div>
                  <div className="mono rounded-lg border border-border bg-background/50 p-4 text-center text-sm">Inglés (Profesional)</div>
                </div>
              </CardContent>
            </Card>
          </div>
      </div>
    </section>
  );
}