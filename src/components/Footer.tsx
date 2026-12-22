import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { CV_URL, EMAIL, SOCIALS } from "@/data/site";
import { Availability } from "@/components/Availability";
import { Btn, inkFrom } from "@/components/Btn";
import { FlexWord } from "@/components/FlexWord";
import { Letter } from "@/components/Letter";

export function Footer() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <footer id="contact" className="inv relative overflow-hidden">
      <div className="grid gap-16 px-[var(--gutter)] pb-24 pt-28 lg:grid-cols-2 lg:items-center lg:pt-32">
        <div>
          <h2 className="type-giant max-w-[9ch]">Write me a letter.</h2>
          <p className="type-mid mt-8 max-w-[30ch]">
            I'm looking for full-stack roles and good freelance work.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={copy}
              onPointerEnter={inkFrom}
              className="btn"
              aria-live="polite"
            >
              {copied ? "Address copied" : "Copy my email"}
            </button>
            <Btn line href={CV_URL} download>
              Download CV
            </Btn>
          </div>
          <Availability className="mt-12 text-lg" />
        </div>
        <Letter />
      </div>

      <div className="px-[var(--gutter)] pb-[var(--gutter)]">
        <div className="flex flex-wrap justify-between gap-x-10 gap-y-4 pb-8">
          <nav aria-label="Footer" className="flex flex-wrap gap-x-7 gap-y-3">
            <Link to="/" className="link">
              Home
            </Link>
            <Link to="/" hash="work" className="link">
              Work
            </Link>
            <Link to="/brief" className="link">
              30-second version
            </Link>
            <Link to="/about" className="link">
              About
            </Link>
            {SOCIALS.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="link"
              >
                {s.label}
              </a>
            ))}
          </nav>
          <p>© {new Date().getFullYear()} Akram Said Seghir, Médéa, Algeria</p>
        </div>
        <FlexWord maxVh={30} rise={false}>
          Akram4Dev
        </FlexWord>
      </div>
    </footer>
  );
}
