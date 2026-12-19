import Image from 'next/image';
import Link from 'next/link';
import { Breadcrumbs } from '@/components/breadcrumbs';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import styles from './carbon-footprint-page.module.css';

const scope = [
  {
    title: 'Medición huella de carbono',
    description: 'Cuantificamos las emisiones asociadas al transporte.',
    image: '/media/temporary/greenway-field-assessment.jpg',
    alt: 'Personal revisando información en terreno; fotografía referencial',
  },
  {
    title: 'Levantamiento de información en terreno',
    description: 'Contamos con staff de encuestadores capacitados para recopilar información directamente. Realizamos encuestas y registros que permiten conocer, entre otros aspectos, los hábitos de movilidad de los asistentes.',
    image: '/media/temporary/greenway-team.jpg',
    alt: 'Equipo en una operación; fotografía referencial',
  },
  {
    title: 'Estrategias de reducción',
    description: 'Identificamos oportunidades y proponemos acciones para disminuir las emisiones desde la planificación, como movilidad sostenible, implementación de bicicleteros, eficiencia energética y optimización de recursos.',
    image: '/media/temporary/greenway-clean-energy.jpg',
    alt: 'Infraestructura de energía limpia; fotografía referencial',
  },
  {
    title: 'Compensación de emisiones',
    description: 'Orientamos la gestión de emisiones mediante alternativas de compensación vinculadas a proyectos ambientales, como reforestación y energías limpias, considerando sus certificaciones y estándares verificables.',
    image: '/media/temporary/greenway-operations.jpg',
    alt: 'Operación ambiental; fotografía referencial',
  },
  {
    title: 'Acompañamiento y reconocimientos',
    description: 'Te acompañamos en los procesos de cuantificación, reducción y reconocimiento del programa HuellaChile del Ministerio del Medio Ambiente, además de orientar la documentación necesaria para respaldar iniciativas de carbono neutralidad, cuando corresponda.',
    image: '/media/temporary/greenway-field-assessment.jpg',
    alt: 'Revisión técnica de datos; fotografía referencial',
  },
] as const;

const results = [
  { icon: '↗', title: 'Cálculo de emisiones', description: 'Resultados expresados en toneladas de CO₂ equivalente (tCO₂e).' },
  { icon: '◎', title: 'Fuentes de impacto', description: 'Identificación de las principales fuentes de emisión.' },
  { icon: '◇', title: 'Oportunidades de mejora', description: 'Recomendaciones y medidas para reducir emisiones.' },
  { icon: '▤', title: 'Informe de resultados', description: 'Metodología, resultados y antecedentes de respaldo.' },
] as const;

const terrainPhotos = [
  { src: '/media/temporary/greenway-field-assessment.jpg', alt: 'Revisión de antecedentes en un evento; fotografía referencial' },
  { src: '/media/temporary/greenway-team.jpg', alt: 'Equipo de trabajo en terreno; fotografía referencial' },
  { src: '/media/temporary/greenway-operations.jpg', alt: 'Operación en terreno; fotografía referencial' },
] as const;

export function CarbonFootprintPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className={styles.hero}>
          <div className="container-site">
            <Breadcrumbs light items={[{ name: 'Inicio', href: '/' }, { name: 'Servicios', href: '/servicios' }, { name: 'Huella de Carbono', href: '/servicios/huella-de-carbono' }]} />
            <div className={styles.heroGrid}>
              <div className={styles.heroCopy}>
                <p className={styles.eyebrow}>Huella de carbono</p>
                <h1>Huella de<br />Carbono</h1>
                <p>Medimos y gestionamos la huella de carbono de eventos, empresas y organizaciones. Te acompañamos desde el levantamiento de información hasta la implementación de acciones para reducir y neutralizar tus emisiones.</p>
                <div className={styles.heroActions}>
                  <Link href="/cotizar?servicio=huella-de-carbono">Cotizar servicio <span aria-hidden="true">↗</span></Link>
                  <Link href="/servicios">Conocer otros servicios</Link>
                </div>
              </div>
            </div>
            <p className={styles.heroPhotoNote}>Fotografía referencial · reemplazar por material de Greenway</p>
          </div>
        </section>

        <section className={styles.intro} aria-labelledby="carbon-intro-title">
          <div className={`container-site ${styles.introGrid}`}>
            <div>
              <p className={styles.eyebrow}>El punto de partida</p>
              <h2 id="carbon-intro-title">Conocer el impacto es el primer paso</h2>
              <p>Cada evento, empresa y organización genera emisiones de distintas fuentes; identificarlas y cuantificarlas permite tomar mejores decisiones, definir objetivos y desarrollar estrategias para disminuir su impacto.</p>
              <p>En Greenway combinamos análisis técnico, levantamiento de información y acompañamiento para convertir los resultados en acciones concretas.</p>
            </div>
            <figure className={styles.introPhoto}>
              <Image src="/media/temporary/greenway-field-assessment.jpg" alt="Levantamiento de información en terreno; fotografía referencial" fill sizes="(max-width: 800px) 90vw, 40vw" />
              <figcaption>Imagen referencial</figcaption>
            </figure>
          </div>
        </section>

        <section className={styles.scope} aria-labelledby="carbon-scope-title">
          <div className="container-site">
            <div className={styles.sectionHeading}>
              <div><p className={styles.eyebrow}>Alcance del servicio</p><h2 id="carbon-scope-title">Una medición completa, adaptada a cada proyecto.</h2></div>
              <p>Desarrollamos cada proceso según las características, necesidades y fuentes de emisión de cada evento u organización.</p>
            </div>
            <div className={styles.scopeGrid}>
              {scope.map((item, index) => (
                <article className={styles.scopeCard} key={item.title}>
                  <div className={styles.scopePhoto}><Image src={item.image} alt={item.alt} fill sizes="(max-width: 650px) 90vw, (max-width: 1100px) 45vw, 25vw" /></div>
                  <div className={styles.scopeCopy}><span>0{index + 1}</span><h3>{item.title}</h3><p>{item.description}</p></div>
                </article>
              ))}
            </div>
            <p className={styles.photoNote}>Fotografías referenciales pendientes de reemplazo por registros autorizados de Greenway.</p>
          </div>
        </section>

        <section className={styles.terrain} aria-labelledby="carbon-terrain-title">
          <div className={`container-site ${styles.terrainGrid}`}>
            <div>
              <p className={styles.eyebrow}>Trabajo en terreno</p>
              <h2 id="carbon-terrain-title">La información también se recoge en terreno</h2>
              <p>Para medir correctamente el impacto de un evento es fundamental conocer lo que ocurre durante su desarrollo. Nuestro staff de encuestadores trabaja directamente en terreno apoyando el levantamiento de datos para el cálculo de emisiones.</p>
            </div>
            <div className={styles.terrainPhotos}>
              {terrainPhotos.map((photo) => <figure key={photo.src}><Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 800px) 80vw, 25vw" /></figure>)}
              <span>Imágenes referenciales</span>
            </div>
          </div>
        </section>

        <section className={styles.evidence} aria-labelledby="carbon-evidence-title">
          <div className="container-site">
            <div className={styles.evidenceHeading}>
              <p className={styles.eyebrow}>Evidencia y trazabilidad</p>
              <h2 id="carbon-evidence-title">Información para tomar mejores decisiones.</h2>
              <p>Convertimos los datos recopilados en información clara y accesible para que puedas comprender el impacto de tu evento, organización o proyecto y hacer seguimiento de sus resultados.</p>
            </div>
            <div className={styles.resultGrid}>
              {results.map((result) => <article key={result.title}><span aria-hidden="true">{result.icon}</span><h3>{result.title}</h3><p>{result.description}</p></article>)}
            </div>
            <div className={styles.portalGrid}>
              <div>
                <p className={styles.eyebrow}>AppGreenway</p>
                <h3>Tu información, siempre disponible</h3>
                <p>Nuestros clientes cuentan con un espacio digital exclusivo donde pueden consultar su información, revisar resultados de sus mediciones y descargar reportes fundamentales para su gestión ambiental.</p>
                <Link href="/app-greenway">Conocer AppGreenway <span aria-hidden="true">↗</span></Link>
              </div>
              <figure className={styles.appVisual}>
                <Image src="/media/computador.png" alt="Vista referencial del portal AppGreenway en computador" width={900} height={600} sizes="(max-width: 800px) 90vw, 45vw" />
                <Image src="/media/Celular.png" alt="Vista referencial del portal AppGreenway en celular" width={300} height={590} sizes="(max-width: 800px) 25vw, 12vw" />
              </figure>
            </div>
          </div>
        </section>

        <section className={styles.impact} aria-labelledby="carbon-impact-title">
          <div className="container-site">
            <p className={styles.eyebrow}>Del dato a la acción</p>
            <h2 id="carbon-impact-title">Medir es el comienzo.<br />Gestionar el impacto es el siguiente paso.</h2>
            <p>A partir de la medición trabajamos en acciones para avanzar hacia objetivos ambientales particulares de cada empresa.</p>
            <ol>{['Reducir', 'Compensar', 'Reconocer y avanzar'].map((step, index) => <li key={step}><span>0{index + 1}</span><strong>{step}</strong></li>)}</ol>
          </div>
        </section>

        <section className={styles.cta} aria-labelledby="carbon-cta-title">
          <div className="container-site">
            <p className={styles.eyebrow}>Próximo paso</p>
            <h2 id="carbon-cta-title">Tu impacto puede ser el inicio del cambio</h2>
            <p>Te ayudamos a medir y gestionar tu huella de carbono para avanzar hacia una operación más sostenible.</p>
            <Link href="/cotizar?servicio=huella-de-carbono">Solicitar cotización <span aria-hidden="true">↗</span></Link>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
