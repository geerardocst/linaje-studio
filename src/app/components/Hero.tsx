"use client";

import React, { useEffect, useRef, useState } from "react";
import Matter from "matter-js";

const conceptsData = [
  { id: "c1", text: "IDENTIDAD\nVISUAL", baseRadius: 130, x: 200, y: 200, anchor: "0" },
  { id: "c2", text: "SOCIAL MEDIA\n& FEED", baseRadius: 150, x: 500, y: 150, anchor: "2" },
  { id: "c3", text: "PRODUCTO\nDIGITAL", baseRadius: 140, x: 800, y: 300, anchor: "1" },
  { id: "c4", text: "UX / UI\nDESIGN", baseRadius: 160, x: 300, y: 500, anchor: "1" },
  { id: "c5", text: "MOTION\nGRAPHICS", baseRadius: 140, x: 700, y: 600, anchor: "2" },
  { id: "c6", text: "BRANDING\nESTRATÉGICO", baseRadius: 130, x: 1000, y: 400, anchor: "0" },
  { id: "c7", text: "DESARROLLO\nWEB3", baseRadius: 120, x: 100, y: 600, anchor: "1" },
];

export default function Hero() {
  const sceneRef = useRef<HTMLDivElement>(null);
  const circleRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [concepts, setConcepts] = useState(conceptsData);
  const isDraggingRef = useRef(false);
  const touchStartPosRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  const handleCircleAction = (anchorIndex: string) => {
  if (isDraggingRef.current) return;

  const targetElement = document.getElementById("servicios");
  
  if (targetElement) {
    // Scroll seguro (con o sin Lenis)
    if (typeof window !== 'undefined' && window.lenis) {
      window.lenis.scrollTo(targetElement);
    } else {
      targetElement.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  const event = new CustomEvent("openPillar", { detail: { index: parseInt(anchorIndex) } });
  window.dispatchEvent(event);
};
  useEffect(() => {
    if (!sceneRef.current) return;

    const isMobile = window.innerWidth < 768;
    
    const adjustedConcepts = conceptsData.map((c, idx) => {
      const mobileX = (idx % 2 === 0 ? window.innerWidth * 0.25 : window.innerWidth * 0.75) + (Math.random() * 20 - 10);
      const mobileY = (idx * (window.innerHeight / 8)) + 100;
      return {
        ...c,
        radius: isMobile ? c.baseRadius * 0.5 : c.baseRadius,
        x: isMobile ? mobileX : c.x,
        y: isMobile ? mobileY : c.y
      };
    });
    
    setConcepts(adjustedConcepts);

    // --- MODO MOBILE: Animación CSS ligera sin bloqueo de scroll ---
    if (isMobile) {
      let animationFrameId: number;
      
      const mobileSpheres = adjustedConcepts.map(c => ({
        x: c.x,
        y: c.y,
        vx: (Math.random() - 0.5) * 2.5,
        vy: (Math.random() - 0.5) * 2.5,
        radius: c.radius
      }));

      const updateMobilePhysics = () => {
        const width = sceneRef.current?.clientWidth || window.innerWidth;
        const height = sceneRef.current?.clientHeight || window.innerHeight;

        mobileSpheres.forEach((sphere, i) => {
          sphere.x += sphere.vx;
          sphere.y += sphere.vy;

          if (sphere.x - sphere.radius < 0 || sphere.x + sphere.radius > width) sphere.vx *= -1;
          if (sphere.y - sphere.radius < 0 || sphere.y + sphere.radius > height) sphere.vy *= -1;

          if (circleRefs.current[i]) {
            circleRefs.current[i]!.style.transform = `translate(${sphere.x - sphere.radius}px, ${sphere.y - sphere.radius}px)`;
          }
        });

        animationFrameId = requestAnimationFrame(updateMobilePhysics);
      };

      animationFrameId = requestAnimationFrame(updateMobilePhysics);

      return () => {
        cancelAnimationFrame(animationFrameId);
      };
    }

    // --- MODO DESKTOP: Motor físico Matter.js ---
    const Engine = Matter.Engine,
          Runner = Matter.Runner,
          Bodies = Matter.Bodies,
          Composite = Matter.Composite,
          Mouse = Matter.Mouse,
          MouseConstraint = Matter.MouseConstraint;

    const engine = Engine.create();
    engine.world.gravity.y = 0; 
    engine.world.gravity.x = 0;

    const width = sceneRef.current.clientWidth;
    const height = sceneRef.current.clientHeight;

    const wallOptions = { isStatic: true, render: { visible: false } };
    const walls = [
      Bodies.rectangle(width / 2, -50, width, 100, wallOptions),
      Bodies.rectangle(width / 2, height + 50, width, 100, wallOptions),
      Bodies.rectangle(-50, height / 2, 100, height, wallOptions),
      Bodies.rectangle(width + 50, height / 2, 100, height, wallOptions),
    ];

    const bodies = adjustedConcepts.map((c) => {
      return Bodies.circle(c.x, c.y, c.radius, {
        restitution: 0.95,
        friction: 0.001,
        frictionAir: 0.003,
        density: 0.01,
      });
    });

    Composite.add(engine.world, [...walls, ...bodies]);

    const mouse = Mouse.create(sceneRef.current);
    
    const mouseConstraint = MouseConstraint.create(engine, {
      mouse: mouse,
      constraint: {
        stiffness: 0.6,
        render: { visible: false },
      },
    });

    // Sensibilidad inmediata al primer click en Desktop
    let clickStartPosition = { x: 0, y: 0 };

    Matter.Events.on(mouseConstraint, "mousedown", (event: any) => {
      clickStartPosition = { x: event.mouse.position.x, y: event.mouse.position.y };
    });

    Matter.Events.on(mouseConstraint, "mouseup", (event: any) => {
      const clickedBody = mouseConstraint.body || event.source.body;
      const currentPos = event.mouse.position;
      const dx = currentPos.x - clickStartPosition.x;
      const dy = currentPos.y - clickStartPosition.y;
      const distanceMoved = Math.sqrt(dx * dx + dy * dy);

      if (distanceMoved < 10) {
        if (clickedBody) {
          const bodyIndex = bodies.findIndex((b) => b === clickedBody);
          if (bodyIndex !== -1 && adjustedConcepts[bodyIndex]) {
            handleCircleAction(adjustedConcepts[bodyIndex].anchor);
            return;
          }
        }

        bodies.forEach((body, index) => {
          const dxBody = currentPos.x - body.position.x;
          const dyBody = currentPos.y - body.position.y;
          const distToBody = Math.sqrt(dxBody * dxBody + dyBody * dyBody);

          if (distToBody <= adjustedConcepts[index].radius) {
            handleCircleAction(adjustedConcepts[index].anchor);
          }
        });
      }
    });

    // @ts-ignore
    mouse.element.removeEventListener("mousewheel", mouse.mousewheel);
    // @ts-ignore
    mouse.element.removeEventListener("DOMMouseScroll", mouse.mousewheel);

    Composite.add(engine.world, mouseConstraint);

    // Detección de Arrastre para inhibir click
    Matter.Events.on(mouseConstraint, "startdrag", () => {
      isDraggingRef.current = true;
    });
    Matter.Events.on(mouseConstraint, "enddrag", () => {
      setTimeout(() => { isDraggingRef.current = false; }, 50);
    });

    const runner = Runner.create();
    Runner.run(runner, engine);

    // Repulsión Hover
    Matter.Events.on(engine, "beforeUpdate", () => {
      if (mouse.position.x !== 0 && mouse.position.y !== 0 && !mouseConstraint.body) {
        bodies.forEach((body, i) => {
          const dx = body.position.x - mouse.position.x;
          const dy = body.position.y - mouse.position.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          const interactionRadius = adjustedConcepts[i].radius + 70;

          if (distance < interactionRadius) {
            const forceMagnitude = 0.003 * body.mass;
            Matter.Body.applyForce(body, body.position, {
              x: (dx / distance) * forceMagnitude,
              y: (dy / distance) * forceMagnitude
            });
          }
        });
      }
    });

    // Sync CSS
    Matter.Events.on(engine, "afterUpdate", () => {
      bodies.forEach((body, i) => {
        if (circleRefs.current[i] && adjustedConcepts[i]) {
          const { x, y } = body.position;
          const radius = adjustedConcepts[i].radius;
          circleRefs.current[i]!.style.transform = `translate(${x - radius}px, ${y - radius}px)`;
        }
      });
    });

    // Impulso inicial
    setTimeout(() => {
      bodies.forEach((body) => {
        const forceMagnitude = 0.05 * body.mass;
        Matter.Body.applyForce(body, body.position, {
          x: (Math.random() - 0.5) * forceMagnitude,
          y: (Math.random() - 0.5) * forceMagnitude,
        });
      });
    }, 100);

    const interval = setInterval(() => {
      bodies.forEach((body) => {
        const forceMagnitude = 0.003 * body.mass;
        Matter.Body.applyForce(body, body.position, {
          x: (Math.random() - 0.5) * forceMagnitude,
          y: (Math.random() - 0.5) * forceMagnitude,
        });
      });
    }, 3000);

    return () => {
      clearInterval(interval);
      Runner.stop(runner);
      Engine.clear(engine);
      Matter.Composite.clear(engine.world, false);
    };
  }, []);

  return (
    <section 
      ref={sceneRef} 
      className="relative w-full h-screen bg-white overflow-hidden touch-pan-y"
    >
      {/* CAPA DE TEXTO Y BOTÓN CENTRAL */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center pointer-events-none select-none z-10">
        <h1 className="font-zalando font-black text-[13vw] md:text-[7vw] lg:text-[8vw] leading-[0.85] text-black uppercase tracking-tighter mix-blend-normal mt-12 md:mt-0 px-4 w-full">
          Nada <br />
          Comunica <br />
          Por <br />
          Accidente
        </h1>

        {/* BOTÓN CTA CON CLICS ACTIVADOS */}
        <div className="mt-8 md:mt-10 pointer-events-auto">
          <a
            href="#pricing"
            className="inline-flex items-center justify-center px-8 py-4 bg-[#CCFF00] text-black font-extrabold uppercase tracking-widest rounded-full text-sm md:text-base border border-black/10 hover:bg-black hover:text-[#CCFF00] hover:scale-105 active:scale-95 transition-all duration-300 shadow-[0_10px_25px_rgba(204,255,0,0.4)] cursor-pointer"
          >
            QUIERO MI DISEÑO
          </a>
        </div>
      </div>

     {concepts.map((c, i) => {
        if (!c.radius) return null;
        
        return (
          <div
            key={c.id}
            ref={(el) => {
              circleRefs.current[i] = el;
            }}
            role="button"
            onClick={() => handleCircleAction(c.anchor)}
            onTouchStart={(e) => {
              const touch = e.touches[0];
              touchStartPosRef.current = { x: touch.clientX, y: touch.clientY };
            }}
            onTouchEnd={(e) => {
              const touch = e.changedTouches[0];
              const dx = touch.clientX - touchStartPosRef.current.x;
              const dy = touch.clientY - touchStartPosRef.current.y;
              const distance = Math.sqrt(dx * dx + dy * dy);

              if (distance < 8) {
                e.preventDefault();
                handleCircleAction(c.anchor);
              }
            }}
            className="absolute top-0 left-0 flex items-center justify-center rounded-full text-center cursor-pointer md:cursor-grab md:active:cursor-grabbing z-20 select-none touch-pan-y"
            style={{
              width: c.radius * 2,
              height: c.radius * 2,
              background: "radial-gradient(circle at 25% 25%, rgba(255, 255, 255, 0.6) 0%, rgba(255, 255, 255, 0.05) 50%, transparent 80%)",
              backdropFilter: "blur(12px)",
              WebkitBackdropFilter: "blur(12px)",
              boxShadow: `
                inset 20px 0 40px -15px rgba(255, 150, 200, 0.5),
                inset -20px 0 40px -15px rgba(200, 255, 150, 0.5),
                inset 0 -20px 40px -15px rgba(150, 220, 255, 0.5),
                inset 0 20px 20px -10px rgba(255, 255, 255, 0.9),
                0 20px 40px -10px rgba(0,0,0,0.1)
              `,
              border: "1px solid rgba(255, 255, 255, 0.4)",
            }}
          >
            <span className="text-black text-text-xs md:text-sm font-bold uppercase tracking-widest pointer-events-none px-4 whitespace-pre-wrap leading-relaxed drop-shadow-sm">
              {c.text}
            </span>
          </div>
        );
      })}
    </section>
  );
}