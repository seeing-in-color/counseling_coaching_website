import Link from "next/link";
import { Button, Section, Icon } from "@/components/ui";

export default function NotFound() {
  return (
    <Section className="text-center">
      <div className="mx-auto max-w-lg">
        <p className="font-display text-7xl text-forest">404</p>
        <h1 className="h-display mt-4 text-3xl text-forest">This page wandered off.</h1>
        <p className="mt-4 text-stone">
          The page you&apos;re looking for isn&apos;t here — but the door&apos;s still open. Let&apos;s
          get you back on track.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Button href="/">Back home <Icon name="arrow" className="h-4 w-4" /></Button>
          <Button href="/contact" variant="secondary">Contact</Button>
        </div>
      </div>
    </Section>
  );
}
