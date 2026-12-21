import { isWhatsAppConfigured, whatsappUrl } from '../utils/whatsapp.js';

// Single place that renders a WhatsApp action. Returns nothing when no valid number is configured,
// so a dead link can never appear.
export default function WhatsAppLink({ message = '', className = '', children, ...rest }) {
  if (!isWhatsAppConfigured) return null;
  return (
    <a
      className={className}
      href={whatsappUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      {...rest}
    >
      {children}
    </a>
  );
}
