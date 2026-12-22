import { Btn } from "@/components/Btn";
import { FlexWord } from "@/components/FlexWord";
import { toContact } from "@/components/Header";
import { scrollToY } from "@/lib/motion";

export function Hero() {
  const photo = (
    <span className="relative block w-[24vw] shrink-0 overflow-hidden md:w-[15vw]">
      <img
        src="/myphoto.jpg"
        alt=""
        className="mono absolute inset-0 h-full w-full scale-[1.55] object-cover brightness-125 transition-[scale] duration-700 ease-out-expo hover:scale-[1.2]"
        style={{ objectPosition: "50% 22%", transformOrigin: "52% 34%" }}
      />
    </span>
  );

  return (
    <section className="relative flex min-h-svh flex-col justify-between gap-10 overflow-hidden px-[var(--gutter)] pb-[var(--gutter)] pt-24">
      <p className="type-mid">Akram Said Seghir</p>

      <h1>
        <span className="hidden flex-col gap-[2vh] md:flex">
          <FlexWord maxVh={27}>Full-stack</FlexWord>
          <span className="flex items-stretch gap-[1.2vw]">
            {photo}
            <span className="block min-w-0 flex-1">
              <FlexWord maxVh={27}>Engineer</FlexWord>
            </span>
          </span>
        </span>
        <span className="flex flex-col gap-3 md:hidden">
          <span className="flex items-stretch gap-3">
            {photo}
            <span className="block min-w-0 flex-1">
              <FlexWord maxVh={15}>Full</FlexWord>
            </span>
          </span>
          <FlexWord maxVh={15}>Stack</FlexWord>
          <FlexWord maxVh={15}>Engineer</FlexWord>
        </span>
      </h1>

      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <p className="type-mid max-w-[36ch]">
          I build web and mobile products. The last app I led passed 15K downloads.
        </p>
        <div className="flex flex-wrap gap-2">
          <Btn
            href="#work"
            onClick={(e) => {
              e.preventDefault();
              scrollToY(document.getElementById("work")!);
            }}
          >
            See the work
          </Btn>
          <Btn line href="#contact" onClick={toContact}>
            Write to me
          </Btn>
        </div>
      </div>
    </section>
  );
}
