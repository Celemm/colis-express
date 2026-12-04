/**
 * Calcule le prix d'envoi d'un colis.
 * Tarifs : moins de 2 kg : 4,90 € ; de 2 kg à moins de 10 kg : 8,90 € ;
 * 10 kg et plus : 14,90 €. Un colis express coûte 50 % de plus.
 * Le résultat est arrondi au centime.
 * @param {object} c un colis
 * @returns {number} le prix en euros
 */
export function calculerPrix(c) {
  let p;
  let trf1 = 4.9
  let trf2 = 8.9
  let trf3 = 14.9
  if (c.poids < 2) {
    p = trf1;
  } else if (c.poids < 10) {
    p = trf2;
  } else {
    p = trf3;
  }
  if (c.priorite === "express") {
    p = p * 1.5;
  }
  return Math.round(p * 100) / 100;
}
