import { profile } from '../data/projects'
import { SiWhatsapp } from 'react-icons/si'

export default function WhatsAppButton() {
  if (!profile.whatsapp) return null

  const text = encodeURIComponent(
    "Hi ezrah B.K — I saw your portfolio and I'd like to get in touch.",
  )
  const href = `https://wa.me/${profile.whatsapp}?text=${text}`

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-50 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-xl shadow-black/40 transition-transform hover:scale-105 active:scale-95"
    >
      <SiWhatsapp className="h-7 w-7" />
    </a>
  )
}