import { itemPath } from '../data/items.js'
import { SHOP } from '../data/shop.js'

export function itemsTotal(items) {
  return items.reduce((sum, item) => sum + item.price, 0)
}

export function cityFee(city) {
  return SHOP.cityDeliveryFees[city] ?? SHOP.deliveryFee
}

export function deliveryCost(form) {
  return form.get === 'delivery' ? cityFee(form.city) : 0
}

function jd(amount) {
  return `${Number(amount.toFixed(3))} JD`
}

function itemLink(item) {
  return `${window.location.origin}${itemPath(item)}`
}

function itemText(item) {
  const about = [item.platform, item.region].filter(Boolean).join(', ')
  return `${item.title}${about ? ` (${about})` : ''}${item.serial ? ` ${item.serial}` : ''}, ${jd(item.price)}\n${itemLink(item)}`
}

export function orderMessage(items, form) {
  const subtotal = itemsTotal(items)
  const fee = deliveryCost(form)
  return [
    'Hi 2TUFF! New order:',
    '',
    ...items.map((item) => `• ${itemText(item)}`),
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

export function askMessage(item) {
  return `Hi 2TUFF! I have a question about this one:\n\n${itemText(item)}\n\n`
}

export function sellMessage(form) {
  const trade = form.deal === 'trade'
  return [
    `Hi 2TUFF! I have something to ${trade ? 'trade' : 'sell'}:`,
    '',
    form.what.trim(),
    '',
    `Condition: ${form.condition}`,
    `Included: ${form.included}`,
    ...(trade && form.want.trim() ? [`I want: ${form.want.trim()}`] : []),
    ...(!trade && form.price.trim() ? [`Price I want: ${form.price.trim()} JD`] : []),
    '',
    `Name: ${form.name.trim()}`,
    `City: ${form.city}`,
    '',
    'Photos coming next.',
  ].join('\n')
}

export function whatsappLink(text) {
  return `https://wa.me/${SHOP.whatsapp}?text=${encodeURIComponent(text)}`
}

// Instagram links can't carry a message, so the message is copied for the customer to paste.
export function instagramLink() {
  return `https://ig.me/m/${SHOP.instagram}`
}
