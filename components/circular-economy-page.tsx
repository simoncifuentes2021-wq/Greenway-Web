import Link from 'next/link';
import { Breadcrumbs } from '@/components/breadcrumbs';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { whatsappNumber } from '@/data/site';
import styles from './circular-economy-page.module.css';

const approaches = [
  { title: 'Transformamos', description: 'Residuos orgánicos, plásticos y otros materiales se convierten en nuevos recursos y productos.', mark: '↗' },
  { title: 'Creamos', description: 'Diseñamos y fabricamos objetos, mobiliario y productos a partir de materiales recuperados.', mark: '✳' },
  { title: 'Reutilizamos', description: 'Ofrecemos materiales y soluciones reutilizables, adaptadas a las necesidades de cada evento o empresa.', mark: '↻' },
  { title: 'Compartimos', description: 'Creamos talleres y experiencias para aprender, participar y vivir la economía circular.', mark: '✺' },
] as const;

const ideas = [
  {
    title: 'De lonas y pendones a merchandising',
    description: 'Bolsos, estuches, porta credenciales y accesorios personalizados para marcas y eventos.',
    samples: ['Bolsos', 'Estuches', 'Accesorios'],
  },
  {
    title: 'De plástico recuperado a mobiliario',
    description: 'Bancas, mesas, maceteros y módulos para espacios públicos, corporativos y eventos.',
    samples: ['Bancas', 'Maceteros', 'Módulos'],
  },
  {
    title: 'De estructuras temporales a sistemas reutilizables',
    description: 'Señaléticas, soportes y paneles que puedan acompañar distintas ediciones de un evento.',
    samples: ['Señaléticas', 'Soportes', 'Paneles'],
  },
  {
    title: 'De residuos orgánicos a kits verdes',
    description: 'Compost, maceteros y semillas para crear regalos corporativos y experiencias ambientales.',
    samples: ['Compost', 'Maceteros', 'Semillas'],
  },
  {
    title: 'De materiales recuperados a experiencias',
    description: 'Talleres y activaciones donde las personas puedan crear sus propios objetos y descubrir nuevas formas de reutilizar.',
    samples: ['Talleres', 'Activaciones', 'Aprendizaje'],
  },
] as const;

const pathway = ['Identificamos', 'Diseñamos', 'Desarrollamos', 'Implementamos', 'Evaluamos'] as const;

export function CircularEconomyPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <section className={styles.hero}>
          <div className="container-site">
            <Breadcrumbs light items={[{ name: 'Inicio', href: '/' }, { name: 'Servicios', href: '/servicios' }, { name: 'Economía Circular', href: '/servicios/economia-circular' }]} />
            <div className={styles.heroCopy}>
              <h1>Economía Circular</h1>
              <p>Diseñamos e implementamos soluciones para reducir residuos, promover la reutilización y recuperar materiales provenientes de eventos y producciones.</p>
              <div className={styles.heroActions}>
                <Link href="/cotizar?servicio=economia-circular">Cotizar servicio <span aria-hidden="true">↗</span></Link>
                <Link href="/servicios">Conocer otros servicios</Link>
              </div>
            </div>
            <span className={styles.heroNote}>Fotografía referencial</span>
          </div>
        </section>

        <section aria-labelledby="circular-approaches-title" className={styles.approaches}>
          <div className="container-site">
            <div className={styles.sectionHeading}>
              <h2 id="circular-approaches-title">De cada material puede nacer algo nuevo</h2>
              <p>Exploramos distintas formas de aprovechar los residuos y desarrollar soluciones según las necesidades de cada proyecto.</p>
            </div>
            <div className={styles.approachGrid}>
              {approaches.map((approach, index) => (
                <article key={approach.title} className={styles.approach}>
                  <div className={styles.approachVisual} aria-hidden="true"><span>{approach.mark}</span><small>0{index + 1}</small></div>
                  <h3>0{index + 1} / {approach.title}</h3>
                  <p>{approach.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="circular-ideas-title" className={styles.ideas}>
          <div className="container-site">
            <div className={styles.sectionHeading}>
              <h2 id="circular-ideas-title">Imaginemos una nueva vida para los materiales</h2>
              <p>Cada proyecto abre nuevas posibilidades. Estas son algunas ideas para desarrollar a partir de materiales recuperados y requerimientos específicos.</p>
            </div>
            <div className={styles.ideaList}>
              {ideas.map((idea, index) => (
                <article key={idea.title} className={styles.idea}>
                  <div className={styles.sampleGrid}>
                    {idea.samples.map((sample, sampleIndex) => (
                      <div key={sample} className={styles.sample} data-variant={(index + sampleIndex) % 5}>
                        <span aria-hidden="true">{String(sampleIndex + 1).padStart(2, '0')}</span>
                        <strong>{sample}</strong>
                      </div>
                    ))}
                  </div>
                  <h3>{idea.title}</h3>
                  <p>{idea.description}</p>
                </article>
              ))}
            </div>
            <p className={styles.visualNote}>Visuales conceptuales; cada solución se define según los materiales disponibles y el alcance del proyecto.</p>
          </div>
        </section>

        <section aria-labelledby="circular-pathway-title" className={styles.pathway}>
          <div className="container-site">
            <h2 id="circular-pathway-title">¿Tienes otro material en mente? Exploremos nuevas posibilidades juntos.</h2>
            <p className={styles.pathwayLead}>De una idea a una solución circular.</p>
            <ol>{pathway.map((step, index) => <li key={step}><span>0{index + 1}</span><strong>{step}</strong></li>)}</ol>
            <p>Analizamos cada necesidad y acompañamos el desarrollo de alternativas para aprovechar mejor los materiales y recursos.</p>
          </div>
        </section>

        <section aria-labelledby="circular-next-title" className={styles.next}>
          <div className={`container-site ${styles.nextLayout}`}>
            <div>
              <h2 id="circular-next-title">Tu próxima idea puede tener una segunda vida.</h2>
              <p>Cuéntanos qué necesitas, qué materiales quieres recuperar o qué producto te gustaría desarrollar. En Greenway buscamos la manera de hacerlo posible.</p>
              <a href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent('Hola, quisiera conversar sobre un proyecto de economía circular.')}`} target="_blank" rel="noopener noreferrer">Conversemos sobre tu proyecto <span aria-hidden="true">↗</span></a>
            </div>
            <div className={styles.lampVisual} aria-label="Ilustración conceptual de nuevas posibilidades para materiales recuperados" role="img">
              <span className={styles.lampOne} /><span className={styles.lampTwo} /><span className={styles.lampThree} />
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
