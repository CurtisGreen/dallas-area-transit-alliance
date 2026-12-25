import type { Metadata } from "next";
import { CopyButton } from "@/app/_components/copy-button";

export const metadata: Metadata = {
  title: "Media Kit | Dallas Area Transit Alliance",
  description: "Logos, colors and press contact for the Dallas Area Transit Alliance.",
};

// To add a logo: put its .svg and .png in public/media-kit and add a line here
const logos = [
  {
    file: "data-logo-color",
    name: "Full color",
    use: "Use on white or light backgrounds. Start here.",
    preview: "bg-neutral-100",
  },
  {
    file: "data-logo-white-text",
    name: "Color, white text",
    use: "Use on dark backgrounds.",
    preview: "bg-slate-700",
  },
  {
    file: "data-logo-navy-background",
    name: "On navy",
    use: "Ready-made square for profile pictures.",
    preview: "bg-[#164072]",
  },
  {
    file: "data-logo-white-background",
    name: "On white",
    use: "Use where transparency isn't supported.",
    preview: "bg-white",
  },
  {
    file: "data-logo-black",
    name: "All black",
    use: "One-color printing on light material.",
    preview: "bg-neutral-100",
  },
  {
    file: "data-logo-white",
    name: "All white",
    use: "One-color printing on dark material, or over photos.",
    preview: "bg-slate-700",
  },
];

const colors = [
  { name: "Navy", hex: "#164072" },
  { name: "Gray", hex: "#B3B3B3" },
  { name: "Indigo", hex: "#1B1464" },
  { name: "Red", hex: "#C1272D" },
  { name: "Blue", hex: "#0071BC" },
  { name: "Green", hex: "#006837" },
  { name: "Orange", hex: "#F7931E" },
  { name: "Brown", hex: "#754C24" },
  { name: "Sky", hex: "#29ABE2" },
  { name: "Yellow", hex: "#F4C906" },
];

const description =
  "Dallas Area Transit Alliance (DATA) is a rider-run advocacy group that is not affiliated with Dallas Area Rapid Transit (DART) or any other transit or government agency.";

const pressEmail = "press@ridewithdata.org";

const primary =
  "inline-flex items-center justify-center min-h-11 px-5 rounded-md font-semibold text-white bg-[#164072] hover:bg-blue-700";
const secondary =
  "inline-flex items-center justify-center min-h-11 px-4 rounded-md font-semibold border border-neutral-300 text-slate-900 hover:bg-neutral-100 dark:border-slate-600 dark:text-slate-100 dark:hover:bg-slate-700";
const heading =
  "text-2xl md:text-3xl mt-16 mb-6 font-bold tracking-tight dark:text-slate-100";

export default function MediaKit() {
  return (
    <div className="mb-24">
      <h1 className="mt-12 md:mt-16 mb-6 text-5xl md:text-7xl font-bold tracking-tighter leading-tight dark:text-slate-100">
        Media Kit
      </h1>
      <p className="text-lg max-w-2xl">
        Logos, colors and a short description of DATA for press and partners.
        Press questions? Email{" "}
        <a href={`mailto:${pressEmail}`}>{pressEmail}</a>.
      </p>
      <a href="/media-kit/data-media-kit.zip" download className={primary}>
        Download all logos (.zip)
      </a>

      <h2 className={heading}>Logos</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
        {logos.map(({ file, name, use, preview }) => (
          <section key={file} aria-label={name}>
            <div
              className={`${preview} flex justify-center rounded-md border border-neutral-200 dark:border-slate-700 p-6`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`/media-kit/${file}.svg`}
                alt={`DATA logo, ${name.toLowerCase()}`}
                width={260}
                height={260}
              />
            </div>
            <h3 className="mt-4 text-lg font-bold dark:text-slate-100">
              {name}
            </h3>
            <p>{use}</p>
            <div className="flex flex-wrap gap-2">
              <a
                href={`/media-kit/${file}.png`}
                download
                className={secondary}
                aria-label={`Download ${name} as PNG`}
              >
                PNG
              </a>
              <a
                href={`/media-kit/${file}.svg`}
                download
                className={secondary}
                aria-label={`Download ${name} as SVG`}
              >
                SVG
              </a>
              <CopyButton text={`/media-kit/${file}.png`} className={secondary}>
                Copy link
              </CopyButton>
            </div>
          </section>
        ))}
      </div>
      <p className="mt-8">
        PNGs are 2000 × 2000 pixels. SVGs stay sharp at any size, so use them
        for print and signs.
      </p>

      <h2 className={heading}>Colors</h2>
      <p>Select a color to copy its hex code.</p>
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
        {colors.map(({ name, hex }) => (
          <div key={hex}>
            <div
              className="h-20 rounded-t-md border border-b-0 border-neutral-300 dark:border-slate-600"
              style={{ backgroundColor: hex }}
            />
            <CopyButton
              text={hex}
              className={`${secondary} w-full rounded-t-none`}
              label={`Copy ${name}, ${hex}`}
            >
              {name} {hex}
            </CopyButton>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-x-10">
        <section>
          <h2 className={heading}>About DATA</h2>
          <p className="text-lg">{description}</p>
          <CopyButton text={description} className={secondary}>
            Copy text
          </CopyButton>
        </section>
        <section>
          <h2 className={heading}>Media Contact</h2>
          <p className="text-lg">
            For interviews, statements or other press questions, email{" "}
            <a href={`mailto:${pressEmail}`}>{pressEmail}</a>.
          </p>
          <CopyButton text={pressEmail} className={secondary}>
            Copy email
          </CopyButton>
        </section>
      </div>
    </div>
  );
}
