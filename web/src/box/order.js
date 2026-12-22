import { itemPath } from '../data/items.js'
import { SHOP } from '../data/shop.js'

export function itemsTotal(items) {
  return items.reduce((sum, item) => sum + item.price, 0)
}

export function deliveryCost(form) {
  return form.get === 'delivery' ? SHOP.deliveryFee : 0
}

function jd(amount) {
  return `${Number(amount.toFixed(3))} JD`
}

function itemLink(item) {
  return `${window.location.origin}${itemPath(item)}`
}

function itemLine(item) {
  const about = [item.platform, item.region].filter(Boolean).join(', ')
  return `• ${item.title}${about ? ` (${about})` : ''}${item.serial ? ` ${item.serial}` : ''}, ${jd(item.price)}\n${itemLink(item)}`
}

export function orderMessage(items, form) {
  const subtotal = itemsTotal(items)
  const fee = deliveryCost(form)
  return [
    'Hi 2TUFF! New order:',
    '',
    ...items.map(itemLine),
    '',
    `Name: ${form.name.trim()}`,
    `Phone: ${form.phone.trim()}`,
    form.get === 'delivery' ? `Delivery to: ${form.city}` : 'Pickup',
    `Payment: ${form.pay === 'cliq' ? 'CliQ' : 'Cash'}`,
    '',
    `Items: ${jd(subtotal)}`,
    ...(fee ? [`Delivery: ${jd(fee)}`] : []),
    `TOTAL: ${jd(subtotal + fee)}`,
  ].join('\n')
}

export function whatsappLink(text) {
  return `https://wa.me/${SHOP.whatsapp}?text=${encodeURIComponent(text)}`
}

// Instagram links can't carry a message, so the order is copied for the customer to paste.
export function instagramLink() {
  return `https://ig.me/m/${SHOP.instagram}`
}
