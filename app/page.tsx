import Section from "../components/Section";
import WhatsappFloating from "../components/WhatsappFloating";
import Navbar from "../components/Navbar";

export default function Home() {
  return (
    <main
      className="min-h-screen text-white"
      style={{ backgroundColor: "#344559" }}
    >
      <Navbar />
      <WhatsappFloating />

      {/* espacio para que el navbar fijo no tape */}
      <div className="h-24" />

      {/* HERO (FULL SCREEN CON FOTO DE FONDO) */}
      <Section>
        <section id="inicio" className="relative min-h-screen overflow-hidden">
          {/* Imagen de fondo */}
          <div
            className="absolute inset-0 bg-center bg-cover"
            style={{ backgroundImage: "url('/hero.png')" }}
          />

          {/* Overlay general */}
          <div className="absolute inset-0 bg-black/35" />

          {/* Degradado lateral */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/35 to-transparent" />

          {/* Contenido */}
          <div className="relative mx-auto max-w-6xl px-6 pt-36 md:pt-36 pb-20">
            <p className="text-sm uppercase tracking-widest text-slate-200">
              SERVICIO AUDIOVISUAL PARA PROYECTOS Y CONTENIDO DIGITAL EN CÓRDOBA
            </p>

            <h1 className="mt-3 text-4xl font-bold md:text-6xl leading-tight text-white drop-shadow-[0_2px_18px_rgba(0,0,0,0.6)]">
              Foto y video con drone
            </h1>

            <p className="mt-3 max-w-2xl text-base md:text-lg text-white/75 drop-shadow-[0_2px_12px_rgba(0,0,0,0.55)]">
              Capturamos imágenes y videos desde nuevas perspectivas para mostrar
              espacios y proyectos. Generamos contenido pensado para redes, web y
              presentaciones digitales.
            </p>
          </div>
        </section>
      </Section>

      {/* SERVICIOS */}
      <Section>
        <section
          id="servicios"
          className="mx-auto max-w-6xl px-6 py-14 min-h-[90vh] flex flex-col justify-center"
        >
          <h2 className="text-3xl font-semibold md:text-4xl">Servicios</h2>

          <p className="mt-2 max-w-2xl text-white/75">
            Contenido visual listo para publicar: grabación, edición y entrega
            clara.
            <br />
            Elegí el formato que mejor se adapte a tu proyecto.
          </p>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {/* FOTO AÉREA */}
            <div className="flex h-full flex-col rounded-2xl border border-white/5 bg-black/15 overflow-hidden">
              <img
                src="/fotoaerea.png"
                alt="Foto aérea con drone"
                className="h-44 w-full object-cover"
              />

              <div className="flex flex-1 flex-col p-6 gap-3">
                <h3 className="text-xl font-semibold">Foto aérea</h3>

                <ul className="mt-2 space-y-1.5 text-sm text-white/75">
                  <li>• Fotografías aéreas y en tierra</li>
                  <li>• Selección y edición básica</li>
                  <li>• Entrega digital lista para usar</li>
                </ul>

                <div className="mt-auto pt-4">
                  <button className="w-full rounded-lg bg-blue-500/90 py-2 text-sm font-medium hover:bg-blue-500 transition">
                    Consultar
                  </button>
                </div>
              </div>
            </div>

            {/* VIDEO AÉREO */}
            <div className="flex h-full flex-col rounded-2xl border border-white/5 bg-black/15 overflow-hidden">
              <img
                src="/videoaereo.png"
                alt="Video aéreo con drone"
                className="h-44 w-full object-cover"
              />

              <div className="flex flex-1 flex-col p-6 gap-3">
                <h3 className="text-xl font-semibold">Video aéreo</h3>

                <ul className="mt-2 space-y-1.5 text-sm text-white/75">
                  <li>• Grabación aérea y en tierra</li>
                  <li>• Edición, música y cortes</li>
                  <li>• Formatos vertical y horizontal</li>
                </ul>

                <div className="mt-auto pt-4">
                  <button className="w-full rounded-lg bg-blue-500/90 py-2 text-sm font-medium hover:bg-blue-500 transition">
                    Consultar
                  </button>
                </div>
              </div>
            </div>

            {/* PACK DE CONTENIDO */}
            <div className="flex h-full flex-col rounded-2xl border border-white/5 bg-black/15 overflow-hidden">
              <img
                src="/packcontenido.png"
                alt="Pack de contenido"
                className="h-44 w-full object-cover"
              />

              <div className="flex flex-1 flex-col p-6 gap-3">
                <h3 className="text-xl font-semibold">Pack de contenido</h3>

                <ul className="mt-2 space-y-1.5 text-sm text-white/75">
                  <li>• Fotos + clips combinados</li>
                  <li>• Pensado para redes y web</li>
                  <li>• Material para publicar durante el mes</li>
                </ul>

                <div className="mt-auto pt-4">
                  <button className="w-full rounded-lg bg-blue-500/90 py-2 text-sm font-medium hover:bg-blue-500 transition">
                    Consultar
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </Section>

{/* PORTFOLIO */}
<Section>
  <section id="portfolio" className="mx-auto max-w-6xl px-6 py-12">
    <h2 className="text-3xl font-semibold md:text-4xl">Portafolio</h2>

    <p className="mt-3 max-w-2xl text-white/75">
      Selección de imágenes y videos realizados para distintos proyectos y pruebas de contenido.
    </p>

    {/* GRID DE FOTOS */}
    <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-3">
      {[
        "/portafolio.1.jpg",
        "/portafolio.5.jpg",
        "/portafolio.9.jpg",
        "/portafolio.4.jpg",
        "/portafolio.8.jpg",
        "/portafolio.6.jpg",
      ].map((src, i) => (
        <div
          key={i}
          className="group relative aspect-[4/3] overflow-hidden rounded-lg bg-black/20"
        >
          <img
            src={src}
            alt={`Portafolio ${i + 1}`}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>
      ))}
    </div>

    {/* FILA FINAL: VIDEO + FOTO (para llenar costados y cortar el vacío) */}
    <div className="mt-6 grid gap-3 md:grid-cols-12 items-stretch">
      {/* Video (más ancho) */}
      <div className="overflow-hidden rounded-2xl border border-white/5 bg-black/20 md:col-span-8 aspect-[24/9] max-h-[360px]">
        <video
          className="h-full w-full object-cover"
          src="/portfolio-reel.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
        />
      </div>

      {/* Foto al lado (portafolio.2) */}
      <div className="group overflow-hidden rounded-2xl border border-white/5 bg-black/20 md:col-span-4 aspect-[4/3]">
        <img
          src="/portafolio.2.jpg"
          alt="Portafolio destacado"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>
    </div>
  </section>
</Section>


      {/* NOSOTROS */}
      <Section>
        <section id="nosotros" className="mx-auto max-w-6xl px-6 py-14">
          <h2 className="text-3xl font-semibold md:text-4xl">Nosotros</h2>

          <p className="mt-2 max-w-2xl text-white/75">
            Somos un equipo chico en Córdoba enfocado en crear contenido visual
            con drone y cámara. Trabajamos con una dinámica simple: coordinamos,
            filmamos y entregamos material listo para usar.
          </p>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {[
              {
                t: "Enfoque claro",
                d: "Contenido pensado para redes, web y presentaciones digitales, sin vueltas.",
              },
              {
                t: "Edición incluida",
                d: "Clips cortos, reels y versiones en distintos formatos según tu proyecto.",
              },
              {
                t: "Trabajo local",
                d: "Córdoba Capital y alrededores. Coordinación directa y entregas prolijas.",
              },
            ].map((x) => (
              <div
                key={x.t}
                className="rounded-2xl border border-white/5 bg-black/10 p-6"
              >
                <div className="text-lg font-semibold">{x.t}</div>
                <p className="mt-2 text-sm text-white/70">{x.d}</p>
              </div>
            ))}
          </div>
        </section>
      </Section>

      {/* CONTACTO */}
      <Section>
        <section id="contacto" className="mx-auto max-w-6xl px-6 py-20">
          <h2 className="text-3xl font-semibold md:text-4xl">Contacto</h2>

          <p className="mt-2 max-w-2xl text-white/75">
            Escribinos por WhatsApp y contanos qué necesitás. Te respondemos con
            una propuesta clara según el tipo de contenido y la fecha.
          </p>

          <div className="mt-8 rounded-2xl border border-white/5 bg-black/10 p-6 max-w-2xl">
            <div className="text-lg font-semibold">Para cotizar más rápido</div>
            <ul className="mt-3 space-y-2 text-sm text-white/70">
              <li>• Lugar del proyecto (Córdoba / zona)</li>
              <li>• Tipo de contenido (foto, video o pack)</li>
              <li>• Fecha aproximada</li>
              <li>• Si lo necesitás para redes, web o ambos</li>
            </ul>
          </div>

          {/* CTA FINAL */}
          <div className="mt-14 text-center">
            <h3 className="text-3xl md:text-4xl font-semibold">
              ¿Querés una cotización?
            </h3>

            <p className="mt-2 text-white/75">
              Contanos qué necesitás, dónde es y para cuándo.
            </p>

            <a
              href={`https://wa.me/5493513480584?text=${encodeURIComponent(
                "Hola! Quiero cotizar foto y video con drone. ¿Me pasás info?"
              )}`}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-green-500 px-7 py-3 text-base font-semibold text-white shadow-lg transition hover:bg-green-600"
            >
              <span className="text-lg">💬</span>
              Escribinos por WhatsApp
            </a>
          </div>
        </section>
      </Section>

      <footer className="border-t border-white/15 py-10">
        <div className="mx-auto max-w-6xl px-6 text-sm text-white/70">
          © {new Date().getFullYear()} Aero Vision
        </div>
      </footer>
    </main>
  );
}
