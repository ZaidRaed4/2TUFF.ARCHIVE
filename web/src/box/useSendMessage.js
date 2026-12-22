import { useState } from 'react'
import { whatsappLink } from './order.js'

export function useSendMessage(message) {
  const [sent, setSent] = useState(null)
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(message)
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }

  return {
    message,
    sent,
    copied,
    copy,
    sendWhatsapp: () => {
      window.open(whatsappLink(message), '_blank', 'noopener')
      setSent('whatsapp')
    },
    sendInstagram: () => {
      copy()
      setSent('instagram')
    },
    reset: () => setSent(null),
  }
}
