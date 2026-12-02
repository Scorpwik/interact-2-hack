import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

const FOCO =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco";

const SRC = "/marca/logo-interact2hack.png";
const ANCHO = 384;
const ALTO = 129;

function Marca({ className }: { className?: string }) {
  const grande = className?.includes("text-h1");
  return (
    <Image
      src={SRC}
      alt=""
      width={ANCHO}
      height={ALTO}
      priority
      className={`w-auto max-w-full object-contain object-left ${grande ? "h-esp-9" : "h-esp-7"}`}
    />
  );
}

export function LogoMarca({
  href,
  className,
}: {
  href?: string;
  className?: string;
}) {
  const marca: ReactNode = <Marca className={className} />;
  if (!href) {
    return (
      <span className="inline-flex min-h-esp-7 min-w-0 max-w-full items-center" aria-label="Interact2Hack">
        {marca}
      </span>
    );
  }
  return (
    <Link
      href={href}
      className={`inline-flex min-h-esp-7 min-w-0 max-w-full items-center ${FOCO}`}
      aria-label="Interact2Hack"
    >
      {marca}
    </Link>
  );
}
