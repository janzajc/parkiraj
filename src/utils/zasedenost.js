// Stanje parkirišča glede na delež prostih mest (null = ni podatka o zasedenosti).
export function stanjeZasedenosti(prosta, vsa) {
  if (prosta == null) return { razred: 'neznano', besedilo: vsa ? `${vsa} mest` : 'Število mest ni znano' }
  if (prosta === 0) return { razred: 'polno', besedilo: `Polno · 0/${vsa}` }
  if (prosta / vsa < 0.1) return { razred: 'skoraj', besedilo: `Skoraj polno · ${prosta}/${vsa}` }
  return { razred: 'prosto', besedilo: `Prosto · ${prosta}/${vsa}` }
}
