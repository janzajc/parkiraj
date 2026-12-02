// Stanje parkirišča glede na delež prostih mest.
export function stanjeZasedenosti(prosta, vsa) {
  if (prosta === 0) return { razred: 'polno', besedilo: 'Polno' }
  if (prosta / vsa < 0.1) return { razred: 'skoraj', besedilo: 'Skoraj polno' }
  return { razred: 'prosto', besedilo: 'Prosto' }
}
