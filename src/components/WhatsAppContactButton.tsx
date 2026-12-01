const WHATSAPP_CONTACT_NUMBER = '919588702067'
const WHATSAPP_MESSAGE = 'Hello, I have an urgent enquiry about BBSeeds products.'

export function WhatsAppContactButton() {
  const href = `https://wa.me/${WHATSAPP_CONTACT_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`

  return (
    <a
      className="whatsapp-contact-button"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Message the BBSeeds owner on WhatsApp"
      title="Chat with us on WhatsApp"
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M20.4 11.6a8.4 8.4 0 0 1-12.4 7.3L3.2 20l1.1-4.7a8.4 8.4 0 1 1 16.1-3.7Z" />
        <path d="M8.1 7.7c.2-.5.5-.6.8-.6h.5c.2 0 .4.1.5.4l.8 1.8c.1.2.1.4 0 .6l-.6.8c-.2.2-.2.4 0 .6.5.9 1.2 1.6 2.1 2.1.2.1.4.1.6-.1l.8-1c.2-.2.4-.2.6-.1l1.8.9c.2.1.3.3.3.5 0 .4-.2 1.2-.8 1.6-.5.4-1.2.6-2 .4-1.1-.2-2.4-.8-3.7-2-1.1-1-2-2.3-2.3-3.4-.3-1 .1-1.9.6-2.5Z" />
      </svg>
    </a>
  )
}
