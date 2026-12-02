import Image from "next/image";
import Link from "next/link";

const FOCO =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foco";

export function LogoMarca({ href }: { href: string }) {
  return (
    <Link
      href={href}
      className={`inline-flex min-h-esp-7 min-w-0 max-w-full items-center gap-esp-2 ${FOCO}`}
    >
      <span className="relative size-esp-7">
        <Image
          src="/iconos/icono-192.png"
          alt=""
          fill
          sizes="48px"
          className="object-contain"
        />
      </span>
      <span className="min-w-0 break-words font-display text-h2 font-black leading-none">
        Interact2Hack
      </span>
    </Link>
  );
}
