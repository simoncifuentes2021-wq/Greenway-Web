import Image from 'next/image';
import Link from 'next/link';

export function StoreBanner() {
  return (
    <section aria-labelledby="store-banner-title" className="bg-white py-16 sm:py-24">
      <div className="container-site">
        <Link href="/greenway-store" className="group relative grid min-h-[420px] overflow-hidden rounded-2xl bg-forest text-white lg:grid-cols-[1.1fr_.9fr]">
          <div className="relative z-10 flex flex-col justify-between gap-12 p-8 sm:p-12 lg:p-16">
            <p className="eyebrow text-sage">Una extensión de Greenway</p>
            <div>
              <h2 id="store-banner-title" className="font-display text-[clamp(3rem,5.5vw,5.8rem)] font-semibold leading-[.94] tracking-[-.065em]">Greenway<br />Store<span className="text-sage">.</span></h2>
              <p className="mt-6 max-w-lg text-base leading-7 text-white/75 sm:text-lg">Productos de aseo y soluciones para separar y gestionar materiales en tu operación.</p>
              <span className="mt-9 inline-flex items-center gap-4 border-b border-white/50 pb-2 text-sm font-bold transition-[gap,border-color] duration-300 group-hover:gap-7 group-hover:border-white">Explorar productos <span aria-hidden="true">↗</span></span>
            </div>
          </div>
          <div className="relative min-h-[250px] overflow-hidden lg:min-h-full">
            <Image src="/media/temporary/greenway-operations.jpg" alt="Puntos de separación de materiales en una operación ambiental" fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-r from-forest/35 to-transparent lg:from-forest/50" />
            <span className="absolute bottom-5 right-6 text-[.65rem] uppercase tracking-[.18em] text-white/75">Imagen referencial</span>
          </div>
        </Link>
      </div>
    </section>
  );
}
