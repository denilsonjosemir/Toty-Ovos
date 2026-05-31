import Link from "next/link";
import { WHATSAPP_URL } from "@/lib/data";
import { WaIcon } from "@/components/site/wa-icon";

// Floating WhatsApp CTA — visible on every page, mobile-priority.
export function WhatsAppFloat() {
  return (
    <Link
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar connosco no WhatsApp"
      className="fixed bottom-5 right-5 z-[120] flex h-14 w-14 items-center justify-center rounded-full bg-whatsapp text-white shadow-[0_4px_20px_rgba(37,211,102,0.4)] transition-transform duration-base ease-brand hover:scale-105 active:scale-95 md:bottom-8 md:right-8"
    >
      <WaIcon className="h-7 w-7" />
    </Link>
  );
}
