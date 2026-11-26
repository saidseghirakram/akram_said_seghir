import type { CSSProperties, ReactNode } from "react";

export function BrowserFrame({
  address,
  className = "",
  children,
}: {
  address: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={`overflow-hidden rounded-xl bg-[#1b1b19] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.5)] ring-1 ring-black/40 ${className}`}
    >
      <div className="flex items-center gap-1.5 px-3 py-2">
        <span className="h-2 w-2 rounded-full bg-[#ff5f57]" />
        <span className="h-2 w-2 rounded-full bg-[#febc2e]" />
        <span className="h-2 w-2 rounded-full bg-[#28c840]" />
        <span className="ml-3 truncate rounded-md bg-white/5 px-2 py-0.5 font-mono text-[0.55rem] text-white/45">
          {address}
        </span>
      </div>
      {children}
    </div>
  );
}

export function PhoneFrame({
  className = "",
  style,
  children,
}: {
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
}) {
  return (
    <div
      className={`shrink-0 overflow-hidden rounded-[2rem] border-[5px] border-[#151513] bg-[#151513] shadow-[0_30px_70px_-20px_rgba(0,0,0,0.55)] ${className}`}
      style={{ aspectRatio: "9 / 19.5", ...style }}
    >
      <div className="relative h-full w-full overflow-hidden rounded-[1.6rem]">
        <span className="absolute left-1/2 top-1.5 z-10 h-3.5 w-[34%] -translate-x-1/2 rounded-full bg-[#151513]" />
        {children}
      </div>
    </div>
  );
}
