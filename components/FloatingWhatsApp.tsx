import { WhatsAppIcon } from "./Icons";

interface FloatingWhatsAppProps {
  href: string;
  label: string;
}

export function FloatingWhatsApp({ href, label }: FloatingWhatsAppProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="floating-whatsapp"
    >
      <WhatsAppIcon size={28} />
    </a>
  );
}
