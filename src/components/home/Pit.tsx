import { useEffect, useRef, useState } from "react";
import type { Body, Constraint } from "matter-js";
import { SKILLS } from "@/data/site";
import { gsap, reducedMotion } from "@/lib/motion";

const CHIPS = SKILLS.flatMap((g) => g.items.map((label) => ({ label, group: g.label })));
const BALLS = [96, 64, 132, 48, 80, 40, 110, 56];

/** The toolkit as a pile of paper scraps and ink dots you can throw around. */
export function Pit() {
  const pit = useRef<HTMLDivElement>(null);
  const kick = useRef<(group: string) => void>(() => {});
  const [group, setGroup] = useState<string | null>(null);

  useEffect(() => {
    const box = pit.current!;
    let stop = () => {};
    let dead = false;
    const start = async () => {
      const mod = await import("matter-js");
      const M = mod.default ?? mod;
      await document.fonts.ready;
      if (dead) return;
      const els = Array.from(box.querySelectorAll<HTMLElement>("[data-chip]"));
      const engine = M.Engine.create({ gravity: { x: 0, y: 1, scale: 0.0014 } });
      let W = box.clientWidth;
      let H = box.clientHeight;
      const opt = { restitution: 0.35, friction: 0.35, frictionAir: 0.012 };
      const bodies: Body[] = els.map((el, i) => {
        const w = el.offsetWidth;
        const h = el.offsetHeight;
        const x = w / 2 + Math.random() * Math.max(1, W - w);
        const y = -80 - i * 46;
        return el.dataset.chip === "ball"
          ? M.Bodies.circle(x, y, w / 2, { ...opt, restitution: 0.7 })
          : M.Bodies.rectangle(x, y, w, h, { ...opt, angle: (Math.random() - 0.5) * 0.9 });
      });
      let walls: Body[] = [];
      const fence = () => {
        M.Composite.remove(engine.world, walls);
        const s = { isStatic: true };
        walls = [
          M.Bodies.rectangle(W / 2, H + 100, W * 3, 200, s),
          M.Bodies.rectangle(-100, H / 2 - 1500, 200, H + 4000, s),
          M.Bodies.rectangle(W + 100, H / 2 - 1500, 200, H + 4000, s),
        ];
        M.Composite.add(engine.world, walls);
      };
      fence();
      M.Composite.add(engine.world, bodies);

      const draw = () =>
        bodies.forEach((b, i) => {
          const el = els[i];
          el.style.transform = `translate(${b.position.x - el.offsetWidth / 2}px, ${b.position.y - el.offsetHeight / 2}px) rotate(${b.angle}rad)`;
          el.style.visibility = "visible";
        });
      let on = true;
      const tick = (_: number, dt: number) => {
        if (!on) return;
        M.Engine.update(engine, Math.min(dt, 1000 / 60));
        draw();
      };
      if (reducedMotion()) {
        for (let i = 0; i < 500; i++) M.Engine.update(engine, 1000 / 60);
        draw();
      }
      gsap.ticker.add(tick);

      let hold: Constraint | null = null;
      const pos = (e: PointerEvent) => {
        const r = box.getBoundingClientRect();
        return { x: e.clientX - r.left, y: e.clientY - r.top };
      };
      const down = (e: PointerEvent) => {
        const el = (e.target as Element).closest<HTMLElement>("[data-chip]");
        if (!el) return;
        const b = bodies[els.indexOf(el)];
        const p = pos(e);
        hold = M.Constraint.create({
          pointA: p,
          bodyB: b,
          pointB: { x: p.x - b.position.x, y: p.y - b.position.y },
          stiffness: 0.12,
          damping: 0.1,
          length: 0,
        });
        M.Composite.add(engine.world, hold);
      };
      const move = (e: PointerEvent) => {
        if (hold) hold.pointA = pos(e);
      };
      const up = () => {
        if (hold) M.Composite.remove(engine.world, hold);
        hold = null;
      };
      box.addEventListener("pointerdown", down);
      window.addEventListener("pointermove", move);
      window.addEventListener("pointerup", up);
      window.addEventListener("pointercancel", up);

      kick.current = (g) =>
        bodies.forEach((b, i) => {
          if (els[i].dataset.group !== g) return;
          M.Body.setVelocity(b, { x: (Math.random() - 0.5) * 12, y: -17 - Math.random() * 9 });
          M.Body.setAngularVelocity(b, (Math.random() - 0.5) * 0.24);
        });

      const io = new IntersectionObserver(([e]) => {
        on = e.isIntersecting;
      });
      io.observe(box);
      const ro = new ResizeObserver(() => {
        if (box.clientWidth === W && box.clientHeight === H) return;
        W = box.clientWidth;
        H = box.clientHeight;
        fence();
        bodies.forEach((b) => {
          if (b.position.x > W || b.position.y > H)
            M.Body.setPosition(b, { x: Math.random() * W * 0.8 + W * 0.1, y: -60 });
        });
      });
      ro.observe(box);
      stop = () => {
        gsap.ticker.remove(tick);
        io.disconnect();
        ro.disconnect();
        box.removeEventListener("pointerdown", down);
        window.removeEventListener("pointermove", move);
        window.removeEventListener("pointerup", up);
        window.removeEventListener("pointercancel", up);
        M.Engine.clear(engine);
      };
    };
    // Nothing falls until someone is there to see it.
    const wait = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        wait.disconnect();
        void start();
      },
      { threshold: 0.25 },
    );
    wait.observe(box);
    return () => {
      dead = true;
      wait.disconnect();
      stop();
    };
  }, []);

  return (
    <section className="inv relative flex h-svh min-h-[42rem] flex-col">
      <div className="pointer-events-none order-1 flex flex-col gap-6 px-[var(--gutter)] pt-24 md:flex-row md:items-end md:justify-between">
        <h2 className="type-giant relative z-10 text-white mix-blend-difference">
          Pick up
          <br />
          my tools.
        </h2>
        <div
          role="group"
          aria-label="Highlight a skill group"
          className="pointer-events-auto relative z-10 flex max-w-xl flex-wrap"
        >
          {SKILLS.map((g) => (
            <button
              key={g.label}
              type="button"
              aria-pressed={group === g.label}
              onClick={() => {
                setGroup(g.label);
                kick.current(g.label);
              }}
              className={`btn -mb-[1.5px] -mr-[1.5px] !min-h-12 !px-4 ${group === g.label ? "" : "btn-line"}`}
            >
              {g.label}
            </button>
          ))}
        </div>
      </div>
      <div
        ref={pit}
        data-tag="Throw"
        className="absolute inset-0 touch-pan-y select-none overflow-hidden"
      >
        <ul>
          {CHIPS.map((c) => {
            const lit = !group || group === c.group;
            return (
              <li
                key={c.label}
                data-chip="scrap"
                data-group={c.group}
                className={`invisible absolute left-0 top-0 cursor-grab whitespace-nowrap border-[1.5px] border-ink px-[0.7em] py-[0.4em] text-[clamp(1.05rem,2.5vw,2.4rem)] leading-none [font-variation-settings:'wdth'_80,'wght'_700] active:cursor-grabbing ${lit ? "bg-ink text-paper" : "bg-paper text-ink"}`}
              >
                {c.label}
              </li>
            );
          })}
        </ul>
        {BALLS.map((s, i) => (
          <span
            key={i}
            data-chip="ball"
            aria-hidden
            className={`invisible absolute left-0 top-0 cursor-grab rounded-full border-[1.5px] border-ink ${i % 2 ? "bg-ink" : "dots bg-paper"}`}
            style={{ width: `clamp(${s * 0.55}px, ${s / 13}vw, ${s}px)`, aspectRatio: 1 }}
          />
        ))}
      </div>
    </section>
  );
}
