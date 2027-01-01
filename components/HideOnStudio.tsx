"use client";

import { usePathname } from "next/navigation";

/**
 * Renders its children everywhere except the embedded Studio (/studio), so the
 * site's menu, footer, banner and analytics never sit on top of the editor or
 * count editing sessions as site traffic.
 */
export default function HideOnStudio({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (pathname?.startsWith("/studio")) return null;
  return <>{children}</>;
}
