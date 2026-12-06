"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/**
 * Обгортка, яка в одному місці (layout) тримає шапку й підвал і дає сторінці її оформлення.
 * Клас обгортки залежить від адреси: від нього йдуть тема, палітра «Про мене» і розміри шапки й підвалу.
 *   головна: `page`; «Про мене»: `about`; сторінки застосунків: `yarn`; усе інше
 *   (політика, підтримка, «Написати мені», 404): `legal`.
 */
function variant(pathname: string) {
  // першим сегментом іде мова (`/uk`, `/en`)
  const segments = pathname.split("/").filter(Boolean).slice(1);
  if (segments.length === 0) return "page";
  const route = segments.length === 1 ? segments[0] : "";
  if (route === "about") return "about";
  if (route === "my-yarn") return "yarn";
  if (route === "health") return "yarn yarn--health";
  return "legal";
}

export function PageShell({
  header,
  footer,
  children,
}: {
  header: ReactNode;
  footer: ReactNode;
  children: ReactNode;
}) {
  const pathname = usePathname();
  return (
    <div className={variant(pathname)}>
      {header}
      {children}
      {footer}
    </div>
  );
}
