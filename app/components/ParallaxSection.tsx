"use client";
import { useEffect, useRef } from "react";

const content = [
  {
    title: "Nossa Essência",
    desc: "A ARQUINOVA nasceu com o propósito de redefinir o morar. Não criamos apenas projetos; materializamos visões de vida. Cada traço é pensado para harmonizar estética impecável com funcionalidade absoluta.",
  },
  {
    title: "Impacto no Entorno",
    desc: "Nossas construções conversam com o meio ambiente. Utilizamos práticas de design sustentável para minimizar impactos, garantindo que o luxo não custe o futuro da nossa natureza.",
  },
  {
    title: "Inovação Tecnológica",
    desc: "A tecnologia é o nosso alicerce invisível. Da concepção do projeto na planta à execução inteligente da obra, implementamos soluções que garantem eficiência, durabilidade e conforto térmico incomparáveis.",
  },
  {
    title: "O Resultado",
    desc: "Casas que não são apenas vistas, mas sentidas. O modelo final emerge das ideias com perfeição milimétrica. Um legado arquitetônico construído para durar gerações.",
  }
];

export default function ParallaxSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const blueprintRef = useRef<HTMLDivElement>(null);
  const transitionRef = useRef<HTMLDivElement>(null);
  const houseRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let gsap: typeof import("gsap").gsap;
    let ScrollTrigger: typeof import("gsap/ScrollTrigger").ScrollTrigger;

    const init = async () => {
      const gsapMod = await import("gsap");
      const stMod = await import("gsap/ScrollTrigger");
      gsap = gsapMod.gsap;
      ScrollTrigger = stMod.ScrollTrigger;
      gsap.registerPlugin(ScrollTrigger);

      const section = sectionRef.current;
      if (!section) return;

      // Initial State - Flat 2D look
      gsap.set([blueprintRef.current, transitionRef.current, houseRef.current], {
        rotationX: 0,
        rotationY: 0,
        rotationZ: 0,
        transformOrigin: "center center",
      });
      gsap.set(transitionRef.current, { z: 0, opacity: 0 });
      gsap.set(houseRef.current, { z: 0, opacity: 0 });

      // Create Timeline tied to section scroll
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom bottom",
          scrub: 1,
        },
      });

      // 1. Tilt into 3D isometric view
      tl.to([blueprintRef.current, transitionRef.current, houseRef.current], {
        rotationX: 60,
        rotationZ: -35,
        duration: 1,
        ease: "power1.inOut"
      })
      // 2. Transition layer pops up and fades in
      .to(transitionRef.current, {
        opacity: 0.8,
        z: 80, // Elevation in 3D
        duration: 1
      }, "-=0.2")
      // 3. Final House layer pops up higher and fades in
      .to(houseRef.current, {
        opacity: 1,
        z: 180, // Highest elevation
        duration: 1.5
      }, "-=0.2");
    };

    init();

    return () => {
      import("gsap/ScrollTrigger").then(({ ScrollTrigger }) => {
        ScrollTrigger.getAll().forEach((t) => t.kill());
      });
    };
  }, []);

  return (
    <section ref={sectionRef} id="impacto-3d" className="relative flex flex-col md:flex-row bg-[#0A0A0A] text-white overflow-hidden">
      
      {/* Left Column: Text content */}
      <div className="w-full md:w-1/2 px-6 md:px-16 lg:px-24 py-32 flex flex-col justify-center z-10">
        <div className="mb-32">
          <p className="section-label uppercase tracking-widest text-sm" style={{ color: "#C8A96B", marginBottom: "1rem" }}>✦ &nbsp; Nossa História e Impacto</p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-light mt-4 mb-6" style={{ fontFamily: "var(--font-cormorant)", color: "#F5F5F5", lineHeight: 1.2 }}>
            Da visão abstrata<br />à realidade tangível
          </h2>
          <p className="text-lg font-light text-white/70 leading-relaxed max-w-lg" style={{ fontFamily: "var(--font-inter)" }}>
            Acreditamos que a arquitetura tem o poder de transformar não apenas espaços, mas a forma como vivemos e interagimos com o mundo ao nosso redor.
          </p>
        </div>

        <div className="space-y-32">
          {content.map((item, i) => (
            <div key={i} className="max-w-lg">
              <h3 className="text-3xl font-light mb-4" style={{ fontFamily: "var(--font-cormorant)", color: "#C8A96B" }}>
                {item.title}
              </h3>
              <p className="text-lg font-light text-white/70 leading-relaxed" style={{ fontFamily: "var(--font-inter)" }}>
                {item.desc}
              </p>
            </div>
          ))}
        </div>
        
        {/* Padding at bottom to match scrolling */}
        <div className="h-[30vh]"></div>
      </div>

      {/* Right Column: Pinned 3D Animation */}
      <div className="w-full md:w-1/2 hidden md:block border-l border-white/5">
        <div className="sticky top-0 h-screen flex items-center justify-center overflow-hidden" style={{ perspective: "1500px" }}>
          
          <div className="relative w-[70%] max-w-[500px] aspect-[4/5]" style={{ transformStyle: "preserve-3d" }}>
            
            {/* Base Blueprint */}
            <div
              ref={blueprintRef}
              className="absolute inset-0 bg-cover bg-center shadow-[0_0_40px_rgba(200,169,107,0.1)]"
              style={{ backgroundImage: "url(/images/blueprint.png)", zIndex: 1 }}
            >
               {/* Dark overlay for better contrast if needed */}
               <div className="absolute inset-0 bg-black/30"></div>
               {/* Frame/Border */}
               <div className="absolute inset-0 border border-[#C8A96B]/40"></div>
            </div>

            {/* Transition/Structure */}
            <div
              ref={transitionRef}
              className="absolute inset-0 bg-cover bg-center shadow-xl"
              style={{ backgroundImage: "url(/images/transition.png)", zIndex: 2 }}
            >
              <div className="absolute inset-0 bg-black/10"></div>
              <div className="absolute inset-0 border border-[#C8A96B]/20"></div>
            </div>

            {/* Final House */}
            <div
              ref={houseRef}
              className="absolute inset-0 bg-cover bg-center shadow-2xl"
              style={{ backgroundImage: "url(/images/house.png)", zIndex: 3 }}
            >
            </div>

          </div>
          
        </div>
      </div>
      
      {/* Mobile view for 3D effect: fallback to simple stacked images */}
      <div className="md:hidden flex flex-col gap-8 px-6 pb-20">
          <div className="relative aspect-[4/5] w-full max-w-md mx-auto mt-12 mb-12">
             <div className="absolute inset-0 bg-cover bg-center border border-[#C8A96B]/40 opacity-50 translate-y-8 translate-x-8" style={{ backgroundImage: "url(/images/blueprint.png)" }}></div>
             <div className="absolute inset-0 bg-cover bg-center border border-[#C8A96B]/20 opacity-70 translate-y-4 translate-x-4" style={{ backgroundImage: "url(/images/transition.png)" }}></div>
             <div className="absolute inset-0 bg-cover bg-center shadow-2xl" style={{ backgroundImage: "url(/images/house.png)" }}></div>
          </div>
      </div>

    </section>
  );
}
