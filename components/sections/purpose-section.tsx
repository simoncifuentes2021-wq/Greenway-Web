import Image from 'next/image';
import styles from './purpose-section.module.css';

export function PurposeSection() {
  return (
    <section aria-labelledby="proposito-title" className={styles.section}>
      <div className={`container-site ${styles.layout}`}>
        <div className={styles.media}>
          <div className={styles.photo}>
            <Image
              src="/media/temporary/greenway-operations.jpg"
              alt="Fotografía referencial de personal clasificando residuos en una operación de reciclaje"
              fill
              sizes="(min-width: 1024px) 52vw, 100vw"
              className="object-cover object-[58%_center]"
            />
          </div>
        </div>
        <div className={styles.copy}>
          <h2 id="proposito-title" data-story-heading className={styles.title}>
            Evolucionamos, nos adaptamos y hacemos que las cosas sucedan.
          </h2>
          <p className={styles.description}>
            Somos un equipo que entiende los desafíos de cada organización como una oportunidad para hacer las cosas mejor. Nos caracteriza la capacidad de adaptarnos, conectar conocimientos y desarrollar nuevas formas de abordar cada necesidad. Combinamos experiencia, iniciativa y capacidad de ejecución para convertir ideas y desafíos en acciones concretas, construyendo relaciones de confianza con quienes trabajan junto a nosotros.
          </p>
        </div>
      </div>
    </section>
  );
}
