import { Link } from 'react-router-dom';
import { SITE } from '../config/site.js';

export default function FloatingWhatsApp() {
  const hasNumber = Boolean(SITE.whatsappNumber);
  const message = encodeURIComponent('Hello, I would like to make an enquiry about the hospital.');

  const icon = (
    <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true" focusable="false">
      <path
        fill="currentColor"
        d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1-.2.2-.6.8-.8 1-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.2.1-.2 0-.3 0-.5l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.8 11.8 0 0 0 4.5 4c2.2.9 2.6.7 3.1.7.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.2-.2-.4-.3z"
      />
    </svg>
  );

  if (hasNumber) {
    return (
      <a
        className="whatsapp-float"
        href={`https://wa.me/${SITE.whatsappNumber}?text=${message}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with the hospital on WhatsApp (opens in a new tab)"
      >
        {icon}
      </a>
    );
  }

  // Until a WhatsApp number is configured, the button leads to the contact page
  // instead of a broken link.
  return (
    <Link className="whatsapp-float is-fallback" to="/contact" aria-label="WhatsApp not yet configured. Go to the contact page">
      {icon}
    </Link>
  );
}
