import { useRef, useState } from "react";
import { EMAIL } from "@/data/site";
import { gsap, reducedMotion, useGSAP } from "@/lib/motion";
import { inkFrom } from "@/components/Btn";

/* The folds, as polygon keyframes on a 210×297 sheet. Same corner count at every step. */
const FOLD = {
  body: [
    "105,0 105,0 210,105 210,297 105,297 0,297 0,105",
    "105,0 105,0 158,150 150,297 105,297 60,297 52,150",
    "105,0 105,0 150,130 205,262 105,232 5,262 60,130",
  ],
  left: ["0,0 105,0 0,105", "105,105 105,0 0,105", "104,150 105,0 60,297", "105,297 105,0 82,240"],
  right: [
    "210,0 105,0 210,105",
    "105,105 105,0 210,105",
    "106,150 105,0 150,297",
    "105,297 105,0 128,240",
  ],
};

/** A blank A4 sheet. Write on it, and it folds itself into a plane and leaves. */
export function Letter() {
  const root = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"write" | "flying" | "sent">("write");
  const { contextSafe } = useGSAP({ scope: root });

  const send = contextSafe((e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (state === "flying") return;
    const d = new FormData(e.currentTarget);
    const name = String(d.get("name")).trim();
    const href = `mailto:${EMAIL}?subject=${encodeURIComponent(`Hello from ${name}`)}&body=${encodeURIComponent(`${String(d.get("message")).trim()}\n\n${name}`)}`;
    const open = () => {
      window.location.href = href;
      setState("sent");
    };
    if (reducedMotion()) return open();
    setState("flying");
    gsap
      .timeline({ defaults: { ease: "power3.inOut", duration: 0.55 } })
      .set(".plane", { autoAlpha: 1, x: 0, y: 0, rotate: 0, scale: 1 })
      .set(".p-body", { attr: { points: FOLD.body[0] } })
      .set(".p-left", { attr: { points: FOLD.left[0] } })
      .set(".p-right", { attr: { points: FOLD.right[0] } })
      .to(".sheet", { autoAlpha: 0, duration: 0.2 })
      .to(".p-left", { attr: { points: FOLD.left[1] } })
      .to(".p-right", { attr: { points: FOLD.right[1] } }, "-=0.3")
      .to(".p-body", { attr: { points: FOLD.body[1] } })
      .to(".p-left", { attr: { points: FOLD.left[2] } }, "<")
      .to(".p-right", { attr: { points: FOLD.right[2] } }, "<")
      .to(".p-body", { attr: { points: FOLD.body[2] } })
      .to(".p-left", { attr: { points: FOLD.left[3] } }, "<")
      .to(".p-right", { attr: { points: FOLD.right[3] } }, "<")
      .to(".plane", { rotate: 38, scale: 0.55, y: 40, duration: 0.6 })
      .to(".plane", {
        x: () => innerWidth,
        y: () => -innerHeight,
        rotate: 48,
        scale: 0.35,
        duration: 0.95,
        ease: "power2.in",
      })
      .call(open)
      .set(".plane", { autoAlpha: 0 })
      .fromTo(
        ".sheet",
        { autoAlpha: 1, yPercent: 110 },
        { yPercent: 0, duration: 0.9, ease: "expo.out" },
      );
  });

  const rule = {
    backgroundImage: "linear-gradient(var(--ink) 1px, transparent 1px)",
    backgroundSize: "100% 2.4rem",
    backgroundPosition: "0 2.35rem",
    lineHeight: "2.4rem",
  };

  return (
    <div ref={root} className="relative mx-auto aspect-[210/297] w-full max-w-[30rem]">
      <form onSubmit={send} className="sheet inv absolute inset-0 flex flex-col gap-5 p-[7%]">
        <label htmlFor="message" className="type-mid">
          Dear Akram,
        </label>
        <textarea
          id="message"
          name="message"
          required
          placeholder="We have a role, a product, an idea…"
          className="min-h-0 w-full flex-1 resize-none bg-transparent text-lg outline-none placeholder:text-ink placeholder:italic"
          style={rule}
        />
        <label className="flex items-baseline gap-3 text-lg">
          <span>From</span>
          <input
            name="name"
            required
            autoComplete="name"
            placeholder="your name"
            className="min-w-0 flex-1 border-b border-ink bg-transparent py-1 outline-none placeholder:text-ink placeholder:italic"
          />
        </label>
        <button
          type="submit"
          disabled={state === "flying"}
          onPointerEnter={inkFrom}
          className="btn"
        >
          Fold and send
        </button>
        <p role="status" className="text-sm">
          {state === "sent"
            ? "Your mail app should be open with this letter in it. Press send there to finish."
            : "This opens your mail app with the letter filled in."}
        </p>
      </form>
      <svg
        viewBox="0 0 210 297"
        aria-hidden
        className="plane pointer-events-none invisible absolute inset-0 z-50 h-full w-full overflow-visible"
        strokeWidth="1"
        strokeLinejoin="round"
      >
        <polygon className="p-body fill-ink stroke-paper" points={FOLD.body[0]} />
        <polygon className="p-left fill-ink stroke-paper" points={FOLD.left[0]} />
        <polygon className="p-right fill-ink stroke-paper" points={FOLD.right[0]} />
      </svg>
    </div>
  );
}
