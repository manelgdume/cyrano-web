import type { StaticImageData } from "next/image";
import phone720 from "../_images/app-phone-720.avif";
import phone1080 from "../_images/app-phone-1080.avif";
import phone1440 from "../_images/app-phone-1440.avif";
import tablet960 from "../_images/app-tablet-960.avif";
import tablet1440 from "../_images/app-tablet-1440.avif";
import tablet1920 from "../_images/app-tablet-1920.avif";
import tablet2700 from "../_images/app-tablet-2700.avif";
import wide1176 from "../_images/app-wide-1176.avif";
import wide1764 from "../_images/app-wide-1764.avif";
import wide2352 from "../_images/app-wide-2352.avif";
import wide3528 from "../_images/app-wide-3528.avif";

const WIDE = [wide1176, wide1764, wide2352, wide3528];
const TABLET = [tablet960, tablet1440, tablet1920, tablet2700];
const PHONE = [phone720, phone1080, phone1440];

/** Already encoded by `pnpm captures`: with next/image, the first visitor of each size waited seconds for it. */
function sources(captures: StaticImageData[]) {
  const { width, height } = captures[0]!;
  return { width, height, srcSet: captures.map(({ src, width }) => `${src} ${width}w`).join(", ") };
}

/**
 * The app at work. Each screen gets a capture taken at the size it is shown, so its text can be read: the whole
 * window, the window without its right panel, or only the conversation.
 */
export function AppShot({ alt }: { alt: string }) {
  return (
    <picture>
      <source
        media="(min-width: 1024px)"
        sizes="(min-width: 1240px) 1176px, calc(100vw - 4rem)"
        {...sources(WIDE)}
      />
      <source media="(min-width: 640px)" sizes="calc(100vw - 4rem)" {...sources(TABLET)} />
      <img
        {...sources(PHONE)}
        sizes="(min-width: 456px) 26rem, calc(100vw - 2.5rem)"
        src={phone1080.src}
        alt={alt}
        loading="eager"
        fetchPriority="high"
        decoding="async"
        className="mx-auto h-auto w-full rounded-xl bg-background shadow-window outline outline-strong max-sm:max-w-[26rem]"
      />
    </picture>
  );
}
