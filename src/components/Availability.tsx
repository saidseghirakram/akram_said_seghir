import { useEffect, useState } from "react";

const ZONE = "Africa/Algiers";

function read() {
  const now = new Date();
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: ZONE,
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(now);
  const get = (t: string) => Number(parts.find((p) => p.type === t)!.value);
  const hour = get("hour");
  const minute = get("minute");
  let ahead = hour * 60 + minute - (now.getHours() * 60 + now.getMinutes());
  if (ahead > 720) ahead -= 1440;
  if (ahead < -720) ahead += 1440;
  return { hour, minute, ahead };
}

function gap(ahead: number) {
  if (!ahead) return "Same time as you.";
  const h = Math.abs(ahead) / 60;
  return `${Number.isInteger(h) ? h : h.toFixed(1)} ${h === 1 ? "hour" : "hours"} ${ahead > 0 ? "ahead of" : "behind"} you.`;
}

/** My clock next to the visitor's, with the day drawn as 24 marks. */
export function Availability({ className = "" }: { className?: string }) {
  const [t, setT] = useState<ReturnType<typeof read> | null>(null);
  useEffect(() => {
    const tick = () => setT(read());
    tick();
    const id = setInterval(tick, 5000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className={className}>
      <p>
        <strong>Open to remote or relocation.</strong>
        <br />
        {t
          ? `It's ${String(t.hour).padStart(2, "0")}:${String(t.minute).padStart(2, "0")} in Médéa, Algeria. ${gap(t.ahead)}`
          : "Based in Médéa, Algeria."}
      </p>
      <div aria-hidden className="mt-3 flex h-5 max-w-72 items-end gap-[3px]">
        {Array.from({ length: 24 }, (_, h) => (
          <span
            key={h}
            className={`flex-1 border border-ink transition-[height] duration-500 ${t?.hour === h ? "h-5 bg-ink" : "h-2"}`}
          />
        ))}
      </div>
    </div>
  );
}
