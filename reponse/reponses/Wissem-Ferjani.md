## Reponses B

**B1.** À travers d'une boucle for qui continue jusqu'à ce que toute la liste soit lue, toutes les valeurs statut sont lues et temps qu'elles ne sont pas égales à "undefined", le statut sera compté

1. La fonction nomme la data qui est lue "liste" plutôt que simplement l'appeler "colis" puisqu'on parle de colis.
2. Pour faire l'incrémentation du comptage, plutôt que répéter le résultat dans le calculateur et + 1, on peut le retirer et tout simplement faire un "=+ 1" pour incrémenter.
3. Le code ne fonctionne tout simplement pas comme voulu car, il remet le compte à 0 si un quelconque statut est égal à undefined, ce qui signifie que tous les comptes corrects avant que le undefined soit lu ne seront pas comptés à la fin.

export function compterParStatut(colis) {
  var res = {};
  for (var i = 0; i < colis.length; i++) {
    if (res[colis[i].statut] == undefined) {
      res[colis[i].statut] =+ 1;
    }
  }
  return res;
}

**B2.** La fonction trouverColis portait l'erreur dans laquelle, à cause d'accolade pour définir ce qui devait être cherché, faisait qu'il manquait un retour à l'intérieur des accolades pour le faire marcher. Donc, ou on rajoute le retour dedans, ou sinon on retire les accolades et le point virgule.
return liste.find((c) => c.id === id );

**B3.**