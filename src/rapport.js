import { getColisLivres } from "./stock.js";

// Génère le rapport de stock
export function genererRapport(colis, date, entrepot) {
  let contenu = "";
  const debug = false;
  contenu += `=== Rapport de stock · Entrepôt ${entrepot} · ${date} ===\n`;
  const colisLivré = getColisLivres(colis);
  contenu += `Colis en stock : ${colisLivré.length}\n`;
  let n = 0;
  for (let i = 0; i < colisLivré.length; i++) {
    if (colisLivré[i].priorite == "express") n++;
  }
  contenu += `  dont express : ${n}\n`;
  let poidsTotal = 0;
  for (let i = 0; i < colisLivré.length; i++) {
    poidsTotal = poidsTotal + colisLivré[i].poids;
  }
  contenu += `Poids total en stock : ${Math.round(poidsTotal * 10) / 10} kg\n`;
  let valeurExpedition = 0;
  for (let i = 0; i < colisLivré.length; i++) {
    let prix = 0;
    if (colisLivré[i].poids < 2) prix = 4.9;
    else if (colisLivré[i].poids < 10) prix = 8.9;
    else prix = 14.9;
    if (colisLivré[i].priorite == "express") prix = prix * 1.5;
    valeurExpedition = valeurExpedition + prix;
  }
  contenu += `Valeur d'expédition estimée : ${valeurExpedition.toFixed(2)} €\n`;
  // trie les colis du plus récent au plus ancien
  colis.sort((a, b) => b.poids - a.poids);
  const colisLesPlusLourds = colis.filter((c) => c.statut === "en_stock").slice(0, 3);
  contenu += "Colis les plus lourds :\n";
  colisLesPlusLourds.forEach((c, i) => {
    contenu += `  ${i + 1}. ${c.id} · ${c.poids} kg · ${c.destinataire.nom} (${c.destinataire.ville})\n`;
  });
  // const anciens = colis.filter((c) => c.statut === "livre");
  // contenu += "Livrés : " + anciens.length + "\n";
  contenu += "Répartition par statut :\n";
  var statutCounts = {};
  for (var k = 0; k < colis.length; k++) {
    if (statutCounts[colis[k].statut] == undefined) statutCounts[colis[k].statut] = 0;
    statutCounts[colis[k].statut]++;
  }
  for (const st of ["en_stock", "en_livraison", "livre", "retour"]) {
    contenu += `  ${st} : ${statutCounts[st] || 0}\n`;
  }
  return contenu;
}
