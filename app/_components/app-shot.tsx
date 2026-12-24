import { getImageProps, type StaticImageData } from "next/image";
import phone from "../_images/app-phone.png";
import tablet from "../_images/app-tablet.png";
import wide from "../_images/app-wide.png";

/**
 * The app at work. Each screen gets a capture taken at the size it is shown, so its text can be read: the whole
 * window, the window without its right panel, or only the conversation.
 */
export function AppShot({ alt }: { alt: string }) {
  const capture = (src: StaticImageData, sizes: string) =>
    getImageProps({ src, sizes, alt, quality: 90, loading: "eager", fetchPriority: "high" }).props;
  const { width, height, srcSet } = capture(wide, "(min-width: 1240px) 1176px, calc(100vw - 4rem)");
  const middle = capture(tablet, "calc(100vw - 4rem)");
  const small = capture(phone, "calc(100vw - 2.5rem)");
  return (
    <picture>
      <source
        media="(min-width: 1024px)"
        {...{ width, height, srcSet }}
        sizes="(min-width: 1240px) 1176px, calc(100vw - 4rem)"
      />
      <source
        media="(min-width: 640px)"
        width={middle.width}
        height={middle.height}
        srcSet={middle.srcSet}
        sizes={middle.sizes}
      />
      {/* eslint-disable-next-line jsx-a11y/alt-text -- its props come from next/image */}
      <img
        {...small}
        className="mx-auto h-auto w-full rounded-xl bg-background shadow-window outline outline-strong max-sm:max-w-[26rem]"
      />
    </picture>
  );
}
