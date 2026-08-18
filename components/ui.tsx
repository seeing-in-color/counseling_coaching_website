import Link from "next/link";
import type { ReactNode } from "react";
import { Icon } from "./Icon";

/** Primary + secondary call-to-action buttons. */
export function Button({
  href,
  children,
  variant = "primary",
  className = "",
  external = false,
}: {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
  external?: boolean;
}) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all duration-300 focus-visible:outline-2";
  const styles = {
    primary:
      "bg-forest text-paper hover:bg-forest-600 shadow-sm hover:shadow-md hover:-translate-y-0.5",
    secondary:
      "bg-transparent text-forest ring-1 ring-forest/25 hover:ring-forest/50 hover:bg-forest/5",
    ghost: "bg-transparent text-forest hover:text-clay-600",
  }[variant];
  const props = external
    ? { target: "_blank", rel: "noopener noreferrer" }
    : {};
  return (
    <Link href={href} className={`${base} ${styles} ${className}`} {...props}>
      {children}
    </Link>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <span className="eyebrow inline-flex items-center gap-2 text-clay-600">
      <span className="h-px w-6 bg-clay/50" aria-hidden />
      {children}
    </span>
  );
}

export function Section({
  children,
  className = "",
  id,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className={`px-6 py-20 md:py-28 ${className}`}>
      <div className="mx-auto max-w-6xl">{children}</div>
    </section>
  );
}

export function CheckItem({ children }: { children: ReactNode }) {
  return (
    <li className="flex items-start gap-3">
      <span className="mt-0.5 flex h-5 w-5 flex-none items-center justify-center rounded-full bg-forest/10 text-forest">
        <Icon name="check" className="h-3 w-3" strokeWidth={2.5} />
      </span>
      <span className="text-stone leading-relaxed">{children}</span>
    </li>
  );
}

export { Icon };
