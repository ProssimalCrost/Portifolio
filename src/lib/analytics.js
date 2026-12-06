import { site } from '../config/site'

/** Origem da campanha (utm_source / utm_campaign) para saber de onde veio cada contato. */
export function getAttribution() {
  if (typeof window === 'undefined') return ''
  try {
    const q = new URLSearchParams(window.location.search)
    const parts = [q.get('utm_source'), q.get('utm_campaign')].filter(Boolean)
    if (parts.length) sessionStorage.setItem('attribution', parts.join(' / '))
    return sessionStorage.getItem('attribution') || ''
  } catch {
    return ''
  }
}

export function defaultMessage() {
  const origin = getAttribution()
  return `Olá! Vim pelo site e gostaria de pedir um orçamento.${origin ? ` (origem: ${origin})` : ''}`
}

export function whatsappUrl(text = defaultMessage()) {
  return `https://wa.me/${site.contact.phone}?text=${encodeURIComponent(text)}`
}

/**
 * Envia eventos para GTM (dataLayer), GA4 (gtag) e Meta Pixel (fbq), se existirem na página.
 * Sem esses scripts instalados, não faz nada.
 */
export function trackEvent(name, params = {}) {
  if (typeof window === 'undefined') return
  try {
    window.dataLayer?.push({ event: name, ...params })
    window.gtag?.('event', name, params)
    if (window.fbq && (name === 'whatsapp_click' || name === 'generate_lead')) {
      window.fbq('track', 'Contact', params)
    }
  } catch {
    /* tracking nunca deve quebrar o site */
  }
}
