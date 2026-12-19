import Image from 'next/image';
import Link from 'next/link';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { ButtonLink } from '@/components/ui/button-link';

const availableRecords = [
  { title: 'Informes de gestión ambiental', description: 'Resultados y reportes posteriores a cada evento, cuando forman parte del servicio.' },
  { title: 'Certificados y gestión de residuos', description: 'Certificados de disposición final y datos de reciclaje, según la operación contratada.' },
  { title: 'Indicadores ambientales', description: 'Datos de reciclaje y emisiones evaluadas, cuando se generan en el proyecto.' },
  { title: 'Registro fotográfico', description: 'Imágenes del proceso y de las instalaciones documentadas.' },
  { title: 'Historial de servicios', description: 'Antecedentes disponibles organizados por evento o locación.' },
];

export function AppGreenwayPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className="internal-hero pb-18 pt-28 text-white sm:pb-24 sm:pt-36">
          <div className="container-site">
            <Link href="/" className="text-sm text-white/70 hover:text-white">Inicio</Link>
            <span aria-hidden="true" className="mx-2 text-white/40">/</span>
            <span className="text-sm text-white">AppGreenway</span>
            <div className="mt-14 grid items-center gap-12 lg:grid-cols-[.95fr_1.05fr] lg:gap-20">
              <div>
                <p className="eyebrow text-eco">Portal de gestión y trazabilidad</p>
                <h1 className="display-title mt-5 max-w-4xl">Tu gestión ambiental en un sólo lugar.</h1>
                <p className="mt-7 max-w-2xl text-lg leading-8 text-white/80">App Greenway, nuestra plataforma digital exclusiva donde los clientes pueden consultar información de sus servicios, acceso a registros, resultados y respaldos para una gestión transparente y trazable.</p>
                <p className="mt-5 text-lg font-semibold text-white">Creamos tecnología para transformar la gestión ambiental.</p>
              </div>
              <figure className="rounded-2xl border border-white/15 bg-white/10 p-4 sm:p-7">
                <Image src="/media/computador.png" alt="Vista referencial de un portal de gestión ambiental en computador" width={1450} height={1050} sizes="(min-width: 1024px) 48vw, 90vw" className="h-auto w-full" priority />
                <figcaption className="mt-3 text-xs leading-5 text-white/70">Visual referencial de la plataforma; interfaz y datos ilustrativos.</figcaption>
              </figure>
            </div>
          </div>
        </section>
        <section aria-labelledby="app-records-title" className="bg-petroleum py-20 text-white sm:py-24 lg:py-28">
          <div className="container-site grid gap-12 lg:grid-cols-[.9fr_1.1fr] lg:gap-20">
            <div>
              <p className="eyebrow text-eco">Evidencia y trazabilidad</p>
              <h2 id="app-records-title" className="mt-5 max-w-xl font-display text-[clamp(2.4rem,5vw,4.5rem)] font-semibold leading-none tracking-[-0.055em]">Todo lo que necesitas respaldar, disponible en tu plataforma.</h2>
              <p className="mt-7 max-w-xl text-lg leading-8 text-white/75">AppGreenway reúne la información generada por los servicios contratados. Los registros disponibles dependen del alcance de cada proyecto y de los datos obtenidos.</p>
              <ButtonLink href="/#portal" className="mt-9 !border-white !bg-white !text-petroleum hover:!bg-sage">Conocer AppGreenway <span aria-hidden="true">→</span></ButtonLink>
            </div>
            <div>
              <ul className="divide-y divide-white/20 border-y border-white/20">
                {availableRecords.map((item, index) => (
                  <li key={item.title} className="grid grid-cols-[2.5rem_1fr] gap-4 py-5 sm:gap-6">
                    <span className="font-display text-sm font-bold text-eco">0{index + 1}</span>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-white">{item.title}</h3>
                      <p className="mt-1 text-sm leading-6 text-white/65">{item.description}</p>
                    </div>
                  </li>
                ))}
              </ul>
              <h3 className="mt-10 font-display text-2xl font-semibold text-white">Más que información, respaldo para demostrar resultados</h3>
              <p className="mt-4 max-w-xl text-base leading-7 text-white/75">La plataforma facilita la transparencia de tu gestión ambiental y permite contar con antecedentes para presentar ante auspiciadores, instituciones y auditorías, según la información disponible del servicio.</p>
            </div>
          </div>
        </section>
        <section aria-labelledby="app-cta-title" className="bg-sage py-16 sm:py-20 lg:py-28">
          <div className="container-site">
            <p className="eyebrow text-charcoal/65">Próximo paso</p>
            <h2 id="app-cta-title" className="mt-5 max-w-5xl font-display text-[clamp(2.8rem,6vw,6rem)] font-semibold leading-[.95] tracking-[-0.065em] text-charcoal">Tu compromiso ambiental merece ser visible.</h2>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-charcoal/70">Gestiona, consulta y respalda resultados de tus servicios con tecnología desarrollada exclusivamente por Greenway.</p>
            <ButtonLink href="/#portal" className="mt-9">Conocer AppGreenway <span aria-hidden="true">→</span></ButtonLink>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
