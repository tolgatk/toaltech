"use client";

import { usePathname } from "next/navigation";
import FloatingButtons from "./FloatingButtons";
import MobileCtaBar from "./MobileCtaBar";
import { isBareRoute } from "@/lib/routes";

/**
 * Kartvizit gibi tam ekran rotalarda yüzen butonlar gösterilmez. Drone sayfalarında
 * telefonda yüzen butonların yerine altta sabit arama ve WhatsApp çubuğu çıkar.
 */
export default function ConditionalFloatingButtons() {
  const pathname = usePathname();
  if (isBareRoute(pathname)) return null;
  if (pathname === "/drone-cekimi" || pathname.startsWith("/drone-cekimi/")) {
    return (
      <>
        <FloatingButtons className="hidden lg:flex" />
        <MobileCtaBar message="Merhaba, drone çekimi için teklif almak istiyorum." />
      </>
    );
  }
  return <FloatingButtons />;
}
