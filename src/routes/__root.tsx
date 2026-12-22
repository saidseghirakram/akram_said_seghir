import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { type ReactNode } from "react";

import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Lost } from "@/components/Lost";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Tag } from "@/components/Tag";
import appCss from "../styles.css?url";

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();

  return (
    <main className="flex min-h-svh flex-col justify-end gap-8 px-[var(--gutter)] pb-[var(--gutter)] pt-24">
      <h1 className="type-giant max-w-[12ch]">This page didn't load.</h1>
      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => {
            router.invalidate();
            reset();
          }}
          className="btn"
        >
          Try again
        </button>
        <a href="/" className="btn btn-line">
          Go home
        </a>
      </div>
    </main>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Akram Said Seghir · Full-Stack Software Engineer" },
      {
        name: "description",
        content:
          "Akram Said Seghir, Full-Stack Software Engineer (React, Next.js, React Native, Node.js). Former Frontend Lead of a travel app with 15K+ downloads. Master's in Software Engineering, ranked 1st. Open to remote and relocation.",
      },
      { name: "author", content: "Akram Said Seghir" },
      { property: "og:site_name", content: "Akram4Dev" },
      { property: "og:title", content: "Akram Said Seghir · Full-Stack Software Engineer" },
      {
        property: "og:description",
        content:
          "React, Next.js, React Native and Node.js. Case studies of web and mobile products I've built. Open to remote and relocation.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://akram-saidseghir.com/" },
      { property: "og:image", content: "https://akram-saidseghir.com/og-image.png" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Akram Said Seghir, Full-Stack Software Engineer" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: "https://akram-saidseghir.com/og-image.png" },
    ],
    scripts: [
      // Before first paint, so a remembered flip never flashes.
      {
        children: `try{localStorage.getItem("flip")==="1"&&document.documentElement.classList.add("flip")}catch(e){}`,
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: "Akram Said Seghir",
          alternateName: "Akram4Dev",
          url: "https://akram-saidseghir.com/",
          image: "https://akram-saidseghir.com/myphoto.jpg",
          jobTitle: "Full-Stack Software Engineer",
          knowsAbout: ["React", "TypeScript", "Next.js", "React Native", "Node.js"],
          alumniOf: { "@type": "CollegeOrUniversity", name: "Université Yahia Fares de Médéa" },
          address: { "@type": "PostalAddress", addressLocality: "Médéa", addressCountry: "DZ" },
          sameAs: [
            "https://www.linkedin.com/in/akram-saidseghir/",
            "https://github.com/saidseghirakram",
          ],
        }),
      },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/favicon.png", type: "image/png" },
      { rel: "apple-touch-icon", href: "/apple-touch-icon.png" },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Roboto+Flex:opsz,wdth,wght@8..144,25..151,100..1000&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: Lost,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const path = useRouterState({ select: (s) => s.location.pathname.replace(/\/$/, "") });

  return (
    <QueryClientProvider client={queryClient}>
      <SmoothScroll />
      <Header />
      {/* Required: nested routes render here. */}
      <Outlet />
      {/* The one-page brief carries its own contact details. */}
      {path !== "/brief" && <Footer />}
      <Tag />
    </QueryClientProvider>
  );
}
