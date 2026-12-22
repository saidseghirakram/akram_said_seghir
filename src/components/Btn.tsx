import type { AnchorHTMLAttributes, PointerEvent } from "react";

/** Flood starts wherever the pointer came in. */
export const inkFrom = (e: PointerEvent<HTMLElement>) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
};

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & { line?: boolean };

export function Btn({ line, className = "", ...rest }: Props) {
  return (
    <a
      {...rest}
      onPointerEnter={inkFrom}
      onPointerLeave={inkFrom}
      className={`btn ${line ? "btn-line" : ""} ${className}`}
    />
  );
}
