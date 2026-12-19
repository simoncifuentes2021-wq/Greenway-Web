import Link from 'next/link';
import Image from 'next/image';
import { Breadcrumbs } from '@/components/breadcrumbs';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { ButtonLink } from '@/components/ui/button-link';
import { whatsappNumber } from '@/data/site';
import styles from './cleaning-detail-page.module.css';

const eventStrengths = [
  { title: 'Equipos preparados', description: 'Personal organizado según cada servicio.', icon: 'people' },
  { title: 'Trabajo coordinado', description: 'Planificación y supervisión de las tareas.', icon: 'check' },
  { title: 'Atención al detalle', description: 'Cuidado de cada espacio intervenido.', icon: 'spark' },
  { title: 'Soluciones flexibles', description: 'Servicios adaptados a cada necesidad.', icon: 'gear' },
] as const;

const eventStages = [
  { title: 'Preparación', description: 'Acondicionamiento y limpieza de espacios en montaje, antes de la apertura.' },
  { title: 'On site', description: 'Limpieza continua y supervisión durante el desarrollo del evento.' },
  { title: 'Cierre y entrega', description: 'Limpieza final y entrega de espacios a producción.' },
] as const;

const eventTeam = [
  { title: 'Personal capacitado', description: 'Personal preparado en normas de higiene, seguridad y operación en terreno.', icon: 'people' },
  { title: 'Supervisión y turnos', description: 'Supervisión constante y flexibilidad de turnos diurnos, nocturnos, montaje y desmontaje.', icon: 'check' },
  { title: 'Cobertura de espacios', description: 'Zonas públicas, perímetro exterior, baños, camarines, áreas técnicas y backstage.', icon: 'spark' },
  { title: 'Insumos y equipamiento', description: 'Insumos y equipamiento incluidos según los requerimientos del cliente.', icon: 'gear' },
] as const;

const eventAreas = [
  'Limpieza en montaje', 'Limpieza de escenarios', 'Limpieza de sector producción',
  'Limpieza de backstage', 'Limpieza canchas y galerías', 'Limpieza de VIP',
  'Limpieza baños', 'Limpieza de exteriores', 'Limpieza de accesos',
  'Limpieza de barras', 'Limpieza de comedores', 'Limpieza de estacionamientos',
  'Limpieza de food trucks', 'Lavado de vasos reutilizables on site',
] as const;

const homeLevels = [
  {
    title: 'Esencial', subtitle: 'Limpieza integral',
    description: 'Una limpieza general y detallada para mantener los espacios limpios y en buenas condiciones.',
    includes: '¿Qué incluye?',
    items: ['Limpieza de pisos, muros y puertas.', 'Limpieza de baños: sanitarios, lavamanos, tinas, shower door y superficies.', 'Limpieza de cocina: encimeras, campana, artefactos y muebles interiores y exteriores.', 'Limpieza de dormitorios y áreas comunes.', 'Limpieza de loggias.', 'Limpieza de terrazas.'],
  },
  {
    title: 'Especializado', subtitle: 'Limpieza en profundidad',
    description: 'Una intervención más exhaustiva que incorpora tratamientos específicos para recuperar y mejorar las condiciones de distintas superficies y materiales.',
    includes: '¿Qué puede incluir adicionalmente?',
    items: ['Lavado profesional de alfombras.', 'Limpieza profunda de sofás y tapicerías.', 'Desmanchado de muros y superficies.', 'Limpieza profunda de juntas y fragües.', 'Limpieza y encerado de pisos parquet.', 'Limpieza detallada de vidrios y persianas.', 'Limpieza especializada de elementos y mobiliario.'],
  },
  {
    title: 'Premium', subtitle: 'Renovación y recuperación',
    description: 'Una solución integral que combina limpieza especializada con trabajos de renovación para recuperar y mejorar la apariencia de los espacios.',
    includes: '¿Qué puede incluir adicionalmente?',
    items: ['Renovación y reemplazo de pisos.', 'Aplicación de pintura en muros o cielos.', 'Renovación de siliconas y fragües.', 'Renovación de guardapolvos y cornisas.', 'Cambios de grifería.', 'Otros servicios de obra adicionales.'],
  },
] as const;

function CleaningIcon({ kind }: { kind: (typeof eventStrengths)[number]['icon'] }) {
  const paths = {
    people: <><circle cx="8" cy="8" r="2.5" /><circle cx="17" cy="9" r="2" /><path d="M3 20v-2a5 5 0 0 1 10 0v2M15 15a4 4 0 0 1 6 3v2" /></>,
    check: <><rect x="5" y="4" width="14" height="17" rx="2" /><path d="M9 4.5V3h6v1.5M8.5 13l2.5 2.5 4.5-5" /></>,
    spark: <><path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8zM19 17l.7 1.3L21 19l-1.3.7L19 21l-.7-1.3L17 19l1.3-.7z" /></>,
    gear: <><circle cx="12" cy="12" r="3" /><path d="M10 3h4l.5 2.1 1.7.8 1.9-1 2.8 2.8-1 1.9.8 1.7 2.1.5v4l-2.1.5-.8 1.7 1 1.9-2.8 2.8-1.9-1-1.7.8L14 23h-4l-.5-2.1-1.7-.8-1.9 1-2.8-2.8 1-1.9-.8-1.7L1 14v-4l2.1-.5.8-1.7-1-1.9 2.8-2.8 1.9 1 1.7-.8z" /></>,
  };
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[kind]}</svg>;
}

const pages = {
  eventos: {
    title: 'Limpieza en eventos',
    eyebrow: 'Eventos y producciones',
    description: 'Ejecutamos limpieza profesional antes, durante y después del evento. Coordinamos personal, supervisión e insumos junto al equipo de producción, de acuerdo con las características de cada recinto.',
    image: '/media/limpieza/Imagen2.jpg',
    alt: 'Estación de lavado de vasos reutilizables instalada en un evento',
    points: ['Preparación de espacios antes de la apertura', 'Limpieza y mantención durante el evento', 'Limpieza de cierre y entrega de espacios'],
  },
  domiciliaria: {
    title: 'Limpieza domiciliaria',
    eyebrow: 'Hogar',
    description: 'Servicio de limpieza profesional para un hogar impecable. Adaptamos cada servicio priorizando el cuidado de los espacios, higiene y detalles.',
    image: '/media/limpieza/Imagen1.jpg',
    alt: 'Living de una vivienda para servicio de limpieza domiciliaria profunda',
    points: ['Limpieza detallada de espacios interiores', 'Plan de trabajo ajustado a cada vivienda', 'Insumos y tareas definidos según requerimientos'],
  },
} as const;

export function CleaningDetailPage({ type }: { type: keyof typeof pages }) {
  const page = pages[type];
  return (
    <>
      <SiteHeader />
      <main>
        <section className="relative isolate flex min-h-[670px] flex-col overflow-hidden bg-forest pb-16 pt-28 text-white sm:min-h-[720px] sm:pb-20 sm:pt-32 lg:min-h-[760px] lg:pb-24 lg:pt-36">
          <Image src={page.image} alt="" fill priority sizes="100vw" className="-z-20 object-cover" />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-forest/95 via-forest/78 to-forest/30" />
          <div className="container-site flex flex-1 flex-col">
            <Breadcrumbs light items={[{ name: 'Inicio', href: '/' }, { name: 'Servicios', href: '/servicios' }, { name: 'Limpieza', href: '/servicios/limpieza' }, { name: page.eyebrow, href: `/servicios/limpieza/${type}` }]} />
            <div className="mt-auto max-w-4xl pt-16">
              <div>
                <p className="eyebrow text-eco">{page.eyebrow}</p>
                <h1 className="display-title mt-5 max-w-3xl text-balance">{page.title}</h1>
                <p className="mt-7 max-w-2xl text-lg leading-8 text-white/75">{page.description}</p>
                <div className="mt-9 flex flex-wrap gap-3">
<ButtonLink href="/cotizar?servicio=limpieza" className="!border-eco !bg-eco !text-white hover:!bg-forest">Cotizar servicio <span aria-hidden="true">→</span></ButtonLink>
                  <ButtonLink href="/servicios/limpieza" variant="secondary" className="!border-white/45 !text-white hover:!bg-white hover:!text-charcoal">Volver a limpieza</ButtonLink>
                </div>
              </div>
            </div>
            <p className="mt-12 text-xs font-semibold uppercase tracking-[.14em] text-white/65">Fotografía referencial</p>
          </div>
        </section>
        {type === 'eventos' ? (
          <section aria-labelledby="cleaning-strengths-title" className={styles.strengths}>
            <div className={`container-site ${styles.strengthsLayout}`}>
              <div>
                <h2 id="cleaning-strengths-title">Limpieza profesional, atención en cada detalle.</h2>
                <p>Coordinamos equipos, tareas y supervisión para responder a las necesidades de cada evento.</p>
              </div>
              <ul className={styles.strengthsGrid}>
                {eventStrengths.map((item) => (
                  <li key={item.title}>
                    <CleaningIcon kind={item.icon} />
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ) : (
          <section aria-labelledby="home-solution-title" className={styles.homeSolution}>
            <div className={`container-site ${styles.homeSolutionLayout}`}>
              <div>
                <h2 id="home-solution-title">Una solución pensada para cada espacio</h2>
                <p>La limpieza se ajusta a las características y necesidades de cada vivienda.</p>
                <ul>
                  <li>Limpieza detallada de espacios</li>
                  <li>Limpieza de superficies</li>
                  <li>Servicio personalizado</li>
                </ul>
                <p className={styles.homeSolutionNote}>Planificación de tareas, personal, insumos y maquinaria especializada según las necesidades de cada vivienda.</p>
              </div>
              <div className={styles.homeSolutionMedia}>
                <Image src="/media/limpieza/Imagen1.jpg" alt="Espacio interior de vivienda para limpieza domiciliaria" fill sizes="(max-width: 800px) 100vw, 45vw" />
              </div>
            </div>
          </section>
        )}
        {type === 'eventos' && (
          <>
            <section aria-labelledby="event-stages-title" className={styles.eventStages}>
              <div className="container-site">
                <h2 id="event-stages-title">Limpieza en cada etapa del evento</h2>
                <ol>
                  {eventStages.map((stage, index) => (
                    <li key={stage.title}>
                      <span>0{index + 1}</span>
                      <h3>{stage.title}</h3>
                      <p>{stage.description}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </section>
            <section aria-labelledby="event-team-title" className={styles.eventTeam}>
              <div className={`container-site ${styles.eventTeamLayout}`}>
                <div>
                  <h2 id="event-team-title">Un equipo preparado para cada operación</h2>
                  <p>Adaptamos los recursos y cobertura de limpieza según las necesidades de cada evento y recinto.</p>
                </div>
                <ul>
                  {eventTeam.map((item) => (
                    <li key={item.title}>
                      <CleaningIcon kind={item.icon} />
                      <h3>{item.title}</h3>
                      <p>{item.description}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
            <section aria-labelledby="event-gallery-title" className={styles.gallery}>
              <div className="container-site">
                <h2 id="event-gallery-title">Limpieza en terreno</h2>
                <p>Conoce parte del trabajo y las operaciones de limpieza en eventos y producciones.</p>
                <div className={styles.galleryPhotos}>
                  <figure><div><Image src="/media/limpieza/Imagen2.jpg" alt="Estación de lavado de vasos reutilizables en un evento" fill sizes="(max-width: 700px) 100vw, 50vw" /></div><figcaption>Lavado de vasos reutilizables on site</figcaption></figure>
                  <figure><div><Image src="/media/temporary/greenway-operations.jpg" alt="Operación ambiental referencial en terreno" fill sizes="(max-width: 700px) 100vw, 50vw" /></div><figcaption>Operación en terreno · imagen referencial</figcaption></figure>
                </div>
                <h3>Áreas que podemos cubrir</h3>
                <ul className={styles.areaList}>{eventAreas.map((area) => <li key={area}>{area}</li>)}</ul>
              </div>
            </section>
            <section aria-labelledby="event-cta-title" className={styles.eventCta}>
              <div className="container-site">
                <h2 id="event-cta-title">Planifiquemos la limpieza de tu próximo evento.</h2>
                <p>Cuéntanos los detalles y prepararemos una solución acorde a tus necesidades.</p>
                <a href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent('Hola, quisiera cotizar limpieza para mi próximo evento.')}`} target="_blank" rel="noopener noreferrer" className={styles.eventCtaButton}>Cotizar servicio <span aria-hidden="true">↗</span></a>
              </div>
            </section>
          </>
        )}
        {type === 'domiciliaria' && (
          <>
            <section aria-labelledby="home-levels-title" className={styles.homeLevels}>
              <div className="container-site">
                <h2 id="home-levels-title">Encuentra el nivel de limpieza que necesitas</h2>
                <div className={styles.homeLevelGrid}>
                  {homeLevels.map((level, index) => (
                    <article key={level.title} className={styles.homeLevel}>
                      <span className={styles.homeLevelNumber}>0{index + 1}</span>
                      <h3>{level.title}</h3>
                      <p className={styles.homeLevelSubtitle}>{level.subtitle}</p>
                      <p>{level.description}</p>
                      <h4>{level.includes}</h4>
                      <ul>{level.items.map((item) => <li key={item}>{item}</li>)}</ul>
                    </article>
                  ))}
                </div>
              </div>
            </section>
            <section aria-labelledby="home-cleaning-cta-title" className={styles.homeCta}>
              <div className="container-site">
                <h2 id="home-cleaning-cta-title">Más tiempo para ti, nosotros nos encargamos de la limpieza.</h2>
                <p>Encuentra en Greenway un servicio confiable y adaptado a tu hogar.</p>
                <a href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent('Hola, quisiera cotizar limpieza domiciliaria para mi hogar.')}`} target="_blank" rel="noopener noreferrer" className={styles.eventCtaButton}>Cotizar servicio <span aria-hidden="true">↗</span></a>
              </div>
            </section>
          </>
        )}
        <section className="bg-white py-10">
          <div className="container-site flex flex-wrap items-center justify-between gap-5">
            <p className="text-sm leading-6 text-muted">¿Buscas otro tipo de limpieza?</p>
            <Link href="/servicios/limpieza" className="text-sm font-semibold text-charcoal underline-offset-4 hover:underline">Ver las opciones de limpieza →</Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
