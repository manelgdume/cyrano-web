import type { StaticImageData } from "next/image";
import type { ReactNode } from "react";
import { AppShot } from "./_components/app-shot";
import { Faq } from "./_components/faq";
import { Footer, Header } from "./_components/frame";
import { Stars } from "./_components/stars";
import edge from "./_images/edge.png";
import moon from "./_images/moon.png";
import moonAtDusk from "./_images/moon-at-dusk.png";
import camp from "./_images/camp.png";
import hats from "./_images/hats.png";
import roses from "./_images/roses.png";
import seal from "./_images/seal.png";
import sword from "./_images/sword.png";
import voyage from "./_images/voyage.png";
import { DESCRIPTION, DOWNLOAD_URL, REPO_URL, SITE_URL } from "./site";

/** What search engines read to know what Cyrano is. */
const ABOUT = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", name: "Cyrano", url: SITE_URL },
    {
      "@type": "SoftwareApplication",
      name: "Cyrano",
      description: DESCRIPTION,
      url: SITE_URL,
      image: `${SITE_URL}/opengraph-image.png`,
      applicationCategory: "DeveloperApplication",
      operatingSystem: "Windows, macOS, Linux",
      downloadUrl: `${REPO_URL}/releases/latest`,
      license: `${REPO_URL}/blob/main/LICENSE`,
      sameAs: REPO_URL,
      offers: { "@type": "Offer", price: 0, priceCurrency: "USD" },
    },
  ],
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ABOUT) }} />
      <Header animated />
      <main>
        <Hero />
        <Features />
        <Faq />
        <CallToAction />
      </main>
      <Footer />
    </>
  );
}

/** Cyrano de Bergerac wrote a voyage to the Moon. Here the app lands on it. */
function Hero() {
  return (
    <Landscape>
      {/* The Moon crumbles into the background. */}
      <div
        style={{ maskImage: `url(${edge.src})` }}
        className="absolute inset-x-0 -bottom-px h-[176px] bg-background mask-[length:1920px_176px] mask-repeat-x"
      />
      <div className="relative px-5 pt-28 text-center sm:px-8 lg:pt-32">
        <h1 className="text-hero font-medium">
          Your agents write. <br className="sm:hidden" />
          You sign.
        </h1>
        <p className="mx-auto mt-5 max-w-[35rem] text-lead text-soft">
          Cyrano is a desktop app for running several coding agents at once, each on its own branch, with the models you
          choose.
        </p>
        <Links />
      </div>
      <div className="page relative mt-28 sm:mt-44 lg:mt-52">
        <AppShot alt="Cyrano with seven sessions in two projects. The open one is adding retries to webhooks: it has asked two subagents, edited files and run the tests." />
      </div>
    </Landscape>
  );
}

/** The Moon under a sky of stars that turn on and off. */
function Landscape({
  id,
  picture = moon,
  className = "",
  children,
}: {
  id?: string;
  picture?: StaticImageData;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} style={{ backgroundImage: `url(${picture.src})` }} className={`moon relative ${className}`}>
      <Stars />
      <div className="relative">{children}</div>
    </section>
  );
}

function Links() {
  return (
    <div className="mt-7 flex flex-wrap justify-center gap-2.5">
      <a
        href={DOWNLOAD_URL}
        className="rounded-full bg-primary px-5 py-3 font-medium text-primary-foreground transition-colors hover:bg-white"
      >
        Download
      </a>
      <a
        href={REPO_URL}
        className="rounded-full border border-stem bg-background/60 px-5 py-3 font-medium transition-colors hover:border-subtle"
      >
        View on GitHub
      </a>
    </div>
  );
}

/** The same Moon without the app over it. Its ground darkens until row 334 of the picture, where it is the color of the footer. */
function CallToAction() {
  return (
    <Landscape id="download" picture={moonAtDusk} className="h-[calc((var(--sky)+334*var(--cell))*1px)]">
      <div className="reveal px-5 pt-28 text-center sm:px-8 lg:pt-32">
        <h2 className="text-hero font-medium">
          Hand over the pen. <br className="sm:hidden" />
          Keep the signature.
        </h2>
        <p className="mx-auto mt-5 max-w-[35rem] text-lead text-soft">Free, open source, and yours to run.</p>
        <Links />
      </div>
    </Landscape>
  );
}

/** Each one is told with something from the stories of Cyrano. */
function Features() {
  return (
    <section id="how" className="page pt-28 lg:pt-40">
      <h2 className="reveal text-center text-section font-medium">Send them far. Keep them close.</h2>
      <div className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-y-16">
        {/* The rose, which is also the logo. */}
        <Feature
          title="An agent on every branch"
          text="Each session works in its own git worktree, so two agents can change the same file at once without getting in each other’s way, or in yours."
          picture={roses}
        />
        {/* The camp of the cadets of Gascony, at the siege of Arras. */}
        <Feature
          title="Call in the cadets"
          text="An agent can hand part of its work to others: several at once to investigate, and one at a time to edit."
          picture={camp}
        />
        {/* The letters to Roxane. */}
        <Feature
          title="Nothing runs without you"
          text="Edits, commands and plugin tools wait for your permission, and you see exactly what is about to happen."
          picture={seal}
        />
        {/* The duel in verse, which ends with a hit on the last line. */}
        <Feature
          title="Have the last word"
          text="Read every change, correct what you don’t like and commit, without leaving the app."
          picture={sword}
        />
        {/* The voyage to the Moon, and the fall back from it. */}
        <Feature
          title="Come back from the Moon"
          text="An agent went too far? Rewind to any message and the files return to how they were when you sent it."
          picture={voyage}
        />
        {/* The one who writes is not always the one who wears the hat. */}
        <Feature
          id="models"
          title="Choose who writes"
          text="A different model in every session: in the cloud with your own keys, or on your machine with Ollama and LM Studio."
          picture={hats}
        />
      </div>
    </section>
  );
}

/** Its picture is wider than any panel: what matters is in the 150 pixels of the middle. */
function Feature({ id, title, text, picture }: { id?: string; title: string; text: string; picture: StaticImageData }) {
  return (
    <article
      id={id}
      className="group reveal max-lg:sm:even:[--late:8%] lg:nth-[3n]:[--late:14%] lg:nth-[3n+2]:[--late:7%]"
    >
      <div
        aria-hidden
        style={{ backgroundImage: `url(${picture.src})` }}
        className="h-72 rounded-2xl border border-strong transition-colors duration-300 group-hover:border-stem bg-[length:640px] bg-center bg-no-repeat [image-rendering:pixelated]"
      />
      <h3 className="mt-5 text-title font-medium">{title}</h3>
      <p className="mt-2 max-w-md text-subtle">{text}</p>
    </article>
  );
}
