import { MessageCircle } from 'lucide-react'

export function WhatsAppButton() {
  return (
    <a
      className="whatsapp-float"
      href="https://wa.me/919021566322"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Goldfinch Coatings on WhatsApp"
      title="Chat with us on WhatsApp"
    >
      <MessageCircle aria-hidden="true" />
      <span className="whatsapp-float__label">WhatsApp</span>
    </a>
  )
}
