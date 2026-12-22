import { useEffect, useRef, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { CV_URL } from "@/data/site";
import { flipColours, scrollToY } from "@/lib/motion";

export const toContact = (e: { preventDefault(): void }) => {
  const el = document.getElementById("contact");
  if (!el) return;
  e.preventDefault();
  scrollToY(el);
};

function Flip() {
  return (
    <button
      type="button"
      aria-label="Swap black and white"
      onClick={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        flipColours(r.left + r.width / 2, r.top + r.height / 2);
      }}
      className="group grid size-11 place-items-center"
    >
      <span className="block size-7 overflow-hidden rounded-full border-2 border-ink transition-transform duration-700 ease-out-expo group-hover:rotate-180">
        <span className="block h-full w-1/2 bg-ink" />
      </span>
    </button>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const path = useRouterState({ select: (s) => s.location.pathname });
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    if (!open) return;
    const esc = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    const wide = window.matchMedia("(min-width: 768px)");
    const shut = () => setOpen(false);
    window.addEventListener("keydown", esc);
    wide.addEventListener("change", shut);
    return () => {
      window.removeEventListener("keydown", esc);
      wide.removeEventListener("change", shut);
    };
  }, [open]);

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-[80] flex items-center justify-between px-[calc(var(--gutter)-0.75rem)] py-3">
        <Link
          to="/"
          viewTransition={{ types: ["page"] }}
          aria-label="Akram4Dev, home"
          className="swell pointer-events-auto grid h-11 place-items-center bg-paper px-3 text-2xl leading-none tracking-tight"
        >
          Akram4Dev
        </Link>
        <nav
          aria-label="Main"
          className="pointer-events-auto flex h-11 items-center gap-5 bg-paper pl-4 pr-3 md:pr-1"
        >
          <span className="hidden items-center gap-7 md:flex">
            <Link to="/" hash="work" className="link">
              Work
            </Link>
            <Link to="/about" viewTransition={{ types: ["page"] }} className="link">
              About
            </Link>
            <a href={CV_URL} download className="link">
              CV
            </a>
            <a href="#contact" onClick={toContact} className="link">
              Contact
            </a>
          </span>
          <Link
            to="/brief"
            viewTransition={{ types: ["fold"] }}
            aria-label="Read my profile in 30 seconds"
            className="grid h-8 place-items-center bg-ink px-3 text-paper transition-[padding] duration-500 ease-out-expo hover:px-5"
          >
            30 sec
          </Link>
          <Flip />
          <button
            ref={toggle}
            type="button"
            aria-expanded={open}
            aria-controls="menu"
            onClick={() => setOpen(!open)}
            className="link min-h-11 md:hidden"
          >
            {open ? "Close" : "Menu"}
          </button>
        </nav>
      </header>
      <div
        id="menu"
        inert={!open}
        className="inv fixed inset-0 z-[70] flex flex-col justify-end gap-1 px-[var(--gutter)] pb-10 transition-[clip-path] duration-700 ease-sheet md:hidden"
        style={{ clipPath: open ? "circle(150% at 100% 0)" : "circle(0% at 100% 0)" }}
      >
        <Link to="/" hash="work" onClick={() => setOpen(false)} className="type-giant">
          Work
        </Link>
        <Link to="/about" onClick={() => setOpen(false)} className="type-giant">
          About
        </Link>
        <a href={CV_URL} download className="type-giant">
          CV
        </a>
        <a
          href="#contact"
          onClick={(e) => {
            setOpen(false);
            toContact(e);
          }}
          className="type-giant"
        >
          Contact
        </a>
      </div>
    </>
  );
}
