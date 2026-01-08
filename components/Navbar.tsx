"use client";

import { useEffect, useRef, useState } from "react";

const menu = [
  { id: "portfolio", label: "Portafolio" },
  { id: "nosotros", label: "Nosotros" },
  { id: "contacto", label: "Contacto" },
];

const services = [
  { id: "servicios", label: "Foto aérea" },
  { id: "servicios", label: "Video aéreo" },
  { id: "servicios", label: "Pack de contenido" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (!wrapRef.current) return;
      if (!wrapRef.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  const scrollTo = (id: string) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  // ✅ ESTILO ÚNICO PARA BOTONES GRANDES
  const btn =
    "rounded-xl px-4 py-2 text-base font-semibold text-white/90 " +
    "bg-white/15 border border-white/15 hover:bg-white/25 transition";

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* Fondo sólido + blur + borde */}
      <div className="bg-[#344559]/95 backdrop-blur-md border-b border-white/10">
        <div className="mx-auto max-w-7xl px-6 py-4">
          <div className="flex items-center justify-between">
            {/* LOGO grande */}
            <a
              href="#inicio"
              onClick={(e) => {
                e.preventDefault();
                scrollTo("inicio");
              }}
              className="inline-flex items-center"
            >
              <img
                src="/logo.png"
                alt="Aero Vision"
                className="h-20 md:h-24 lg:h-28 w-auto"
              />
            </a>

            {/* NAV botones grandes */}
            <nav className="flex items-center gap-4 md:gap-6">
              {/* Servicios dropdown */}
              <div ref={wrapRef} className="relative">
                <button
                  onClick={() => setOpen((v) => !v)}
                  className={btn + " flex items-center gap-2"}
                >
                  Servicios <span className="text-white/70 text-base">▾</span>
                </button>

                {open && (
                  <div className="absolute right-0 mt-3 w-64 overflow-hidden rounded-2xl border border-white/15 bg-[#2b3a4b]/95 shadow-2xl">
                    {services.map((s) => (
                      <button
                        key={s.label}
                        onClick={() => scrollTo(s.id)}
                        className="w-full text-left px-5 py-4 text-base text-white/85 hover:bg-white/10 transition"
                      >
                        {s.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {menu.map((m) => (
                <button
                  key={m.id}
                  onClick={() => scrollTo(m.id)}
                  className={btn}
                >
                  {m.label}
                </button>
              ))}
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}


