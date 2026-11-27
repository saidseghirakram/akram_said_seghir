import { useEffect, useRef, type RefObject } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import Lenis from "lenis";
import { ProjectPoster, type ProjectItem } from "@/components/ProjectPoster";

interface AnimatedCardProps {
  project: ProjectItem;
  index: number;
  totalCards: number;
  smoothProgress: MotionValue<number>;
}

function buildCardKeyframes(index: number, totalCards: number) {
  const steps: number[] = [];
  const yValues: number[] = [];
  const scaleValues: number[] = [];
  const numTransitions = Math.max(totalCards - 1, 1);

  for (let step = 0; step <= numTransitions; step++) {
    const progress = step / numTransitions;
    steps.push(progress);

    if (step < index) {
      yValues.push(1000);
      scaleValues.push(1);
    } else if (step === index) {
      yValues.push(0);
      scaleValues.push(1);
    } else {
      const stackDepth = step - index;
      yValues.push(-stackDepth * 52);
      scaleValues.push(1 - stackDepth * 0.036);
    }
  }

  if (index === 0) {
    return { steps, y: yValues, scale: scaleValues };
  }

  const entryStart = (index - 1) / numTransitions;
  const entryEnd = index / numTransitions;
  const fullSteps: number[] = [];
  const fullY: number[] = [];
  const fullScale: number[] = [];

  for (let i = 0; i < steps.length; i++) {
    if (steps[i] < entryStart) {
      fullSteps.push(steps[i]);
      fullY.push(1000);
      fullScale.push(1);
    }
  }

  fullSteps.push(entryStart);
  fullY.push(1000);
  fullScale.push(1);

  for (let i = 0; i < steps.length; i++) {
    if (steps[i] >= entryEnd) {
      fullSteps.push(steps[i]);
      fullY.push(yValues[i]);
      fullScale.push(scaleValues[i]);
    }
  }

  return { steps: fullSteps, y: fullY, scale: fullScale };
}

function AnimatedCard({ project, index, totalCards, smoothProgress }: AnimatedCardProps) {
  const keyframes = buildCardKeyframes(index, totalCards);
  const y = useTransform(smoothProgress, keyframes.steps, keyframes.y);
  const scale = useTransform(smoothProgress, keyframes.steps, keyframes.scale);

  return (
    <motion.div
      style={{
        y,
        scale,
        zIndex: 700 + index * 10,
        transformOrigin: "center top",
        willChange: "transform",
        backfaceVisibility: "hidden" as const,
        transformStyle: "preserve-3d" as const,
      }}
      className="absolute inset-x-0 top-0 h-full w-full select-none"
    >
      <ProjectPoster p={project} eager={index === 0} />
    </motion.div>
  );
}

export interface ScrollStackDeckProps {
  projects: ProjectItem[];
  title?: string;
  subtitle?: string;
  scrollIndicatorText?: string;
  className?: string;
  showFooter?: boolean;
  enableLenis?: boolean;
  container?: RefObject<HTMLElement | null>;
}

export function ScrollStackDeck({
  projects,
  title = "Selected work",
  subtitle = "",
  scrollIndicatorText = "Scroll",
  className = "",
  showFooter = true,
  enableLenis = true,
  container,
}: ScrollStackDeckProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const showIntro = Boolean(title || subtitle || scrollIndicatorText);

  useEffect(() => {
    if (!enableLenis || container) return;

    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });

    let animationFrameId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      animationFrameId = requestAnimationFrame(raf);
    };
    animationFrameId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(animationFrameId);
      lenis.destroy();
    };
  }, [enableLenis, container]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
    ...(container ? { container } : {}),
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 280,
    damping: 32,
    mass: 0.08,
    restDelta: 0.0001,
  });

  return (
    <div className={`w-full ${className}`}>
      {showIntro && (
        <section className="flex w-full flex-col items-center justify-center px-4 py-16 text-center">
          <div className="flex max-w-3xl flex-col items-center gap-5">
            {title && (
              <h1 className="m-0 text-3xl font-semibold tracking-tight text-neutral-900 sm:text-4xl">
                {title}
              </h1>
            )}
            {subtitle && (
              <p className="m-0 max-w-2xl text-xl font-normal leading-relaxed text-neutral-600 sm:text-2xl">
                {subtitle}
              </p>
            )}
            {scrollIndicatorText && (
              <div className="mt-2 flex items-center justify-center gap-2.5">
                <span className="text-lg text-neutral-600">{scrollIndicatorText}</span>
                <motion.svg
                  animate={{ y: [0, 5, 0] }}
                  transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
                  className="h-6 w-6 text-black"
                  viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"
                >
                  <path d="M12 4.75v13.5M6.75 13.75l5.25 5.5 5.25-5.5" />
                </motion.svg>
              </div>
            )}
          </div>
        </section>
      )}

      <section
        ref={containerRef}
        aria-label="Stacked project showcase"
        className="relative w-full"
        style={{ height: `${projects.length * 45 + 55}vh` }}
      >
        <div className="pointer-events-none sticky top-0 flex h-screen min-h-screen w-full items-start justify-center px-3 pt-20 md:px-6 md:pt-24">
          <div className="pointer-events-auto relative h-[min(76vh,36rem)] w-full max-w-[1400px] overflow-visible md:h-[min(calc(100vh-8rem),48rem)]">
            {projects.map((project, index) => (
              <AnimatedCard
                key={project.id}
                project={project}
                index={index}
                totalCards={projects.length}
                smoothProgress={smoothProgress}
              />
            ))}
          </div>
        </div>
      </section>

      {showFooter && (
        <footer className="flex h-[50vh] flex-col items-center justify-center gap-2 text-sm text-neutral-500">
          <p>shadcnlabs</p>
          <p className="text-xs text-neutral-400">Soft systems · product craft · motion</p>
        </footer>
      )}
    </div>
  );
}

export default ScrollStackDeck;
