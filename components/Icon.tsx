import type { SVGProps } from "react";

/** Line icons, drawn to a consistent 24px grid. */
const paths: Record<string, React.ReactNode> = {
  mountain: (
    <>
      <path d="M3 20h18L14 6l-3.5 6.5L8 9l-5 11Z" />
      <path d="M11.5 12.5 14 8" />
    </>
  ),
  sunrise: (
    <>
      <path d="M12 3v3M5.6 8.6l-.9-.9M18.4 8.6l.9-.9M3 15h3M18 15h3" />
      <path d="M8 15a4 4 0 0 1 8 0" />
      <path d="M2 20h20" />
    </>
  ),
  hearts: (
    <>
      <path d="M9.5 13.6c-2-1.4-3.5-2.8-3.5-4.6a2 2 0 0 1 3.5-1.3A2 2 0 0 1 13 9c0 1.8-1.5 3.2-3.5 4.6Z" />
      <path d="M15.5 17.6c-2-1.4-3.5-2.8-3.5-4.6a2 2 0 0 1 3.5-1.3A2 2 0 0 1 19 13c0 1.8-1.5 3.2-3.5 4.6Z" />
    </>
  ),
  handshake: (
    <>
      <path d="m11 17 2 2a1 1 0 0 0 3-3" />
      <path d="m14 16 2.5 2.5a1 1 0 0 0 3-3l-4-4" />
      <path d="M3 7 6 4l6 3 3-1 6 3" />
      <path d="m3 7 4 8 3-2" />
    </>
  ),
  compass: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m15.5 8.5-2 5-5 2 2-5 5-2Z" />
    </>
  ),
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  check: <path d="M4 12.5 9 17.5 20 6.5" />,
  phone: <path d="M4 5c0 8.3 6.7 15 15 15v-3.5l-4-1.5-2 2a12 12 0 0 1-5-5l2-2L8.5 5H4Z" />,
  mail: (
    <>
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </>
  ),
  spark: <path d="M12 3v6m0 6v6M3 12h6m6 0h6M6 6l3 3m6 6 3 3m0-12-3 3m-6 6-3 3" />,
  leaf: (
    <>
      <path d="M11 20A7 7 0 0 1 4 13c0-5 4-9 16-9 0 12-4 16-9 16Z" />
      <path d="M11 20c0-6 2-9 6-11" />
    </>
  ),
  quote: (
    <path d="M7 7h4v4a4 4 0 0 1-4 4V7Zm10 0h-4v4a4 4 0 0 0 4 4V7Z" />
  ),
};

export function Icon({
  name,
  ...props
}: { name: string } & SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {paths[name] ?? paths.leaf}
    </svg>
  );
}
