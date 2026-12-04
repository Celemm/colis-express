# C-1 
- elle donne le nombre de chaque type de colis 
- elle donne le poids total de tous les colis livré en stock 
- elle determine egalement la valeur/ le prix d'expedition de chaque colis en fonction de son poids 
- elle ressort les 3 colis les plus lourds et les affiche avec le nom de leur destinataire et leur ville


TypeColis(coli) va permettre de determiner si un colis est de type "express" ou "dontexpress" ,
determinerNombreColis(colis :list) va permettre de determiner le ,ombre de colis en fonction de chaque type,
valeurExpedition(colis: list)  en utilisant la fonction "calculerPrix de src/tarifs.js" on va retourner du prix moyen,
triPoids(colis: list ) trie les colis en ressortant les 3 plus lourds,
repartitParStatut(colis: list) va sortir le nombre de colis par type de statut

# C-2

- la fonction va me renvoyer 8 , en fait la fonction n'est pas complete il manque un return du coup la fonction renvoie un undefined

# c-3

  "trie les colis du plus récent au plus ancien" la fonction renvoie les 3 colis les plus lourd en realité 
  "export const filtrerParStatut = (liste, statut) => liste.filter((c) => c.statut === statut);" n'est jamais utilise 
  c'est génant car ça donne de fausses informations et empeche donc la bonne compréhension du code ou du projet
