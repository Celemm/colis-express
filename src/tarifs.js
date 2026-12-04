/**
 * Calcule le prix d'envoi d'un colis.
 * Tarifs : moins de 2 kg : 4,90 € ; de 2 kg à moins de 10 kg : 8,90 € ;
 * 10 kg et plus : 14,90 €. Un colis express coûte 50 % de plus.
 * Le résultat est arrondi au centime.
 * @param {object} c un colis
 * @returns {number} le prix en euros
 */
export function calculerPrix(colis) {
  let poids;
  let trf1 = 4.9
  let trf2 = 8.9
  let trf3 = 14.9
  if (colis.poids < 2) {
    poids = trf1;
  } else if (colis.poids < 10) {
    poids = trf2;
  } else {
    poids = trf3;
  }
  if (colis.priorite === "express") {
    poids = poids * 1.5;
  }
  return Math.round(poids * 100) / 100;
}
