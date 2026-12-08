// Troque pelo número real da loja: código do país + DDD + número, só dígitos.
export const WHATSAPP_NUMBER = '5500000000000'

export function waLink(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

export function waWatch(watch) {
  return waLink(`Olá, RN Luxury! Tenho interesse no ${watch.brand} ${watch.model}. Está disponível?`)
}
