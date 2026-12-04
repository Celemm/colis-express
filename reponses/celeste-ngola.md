**A1** L'envoie devrait couter 22,35€, la fonction rédigé tel quel retournera 13.35€
**A2** La fonction GetColis.livre retourne en réalité la liste des livres actuellement en stock, il faudrait le renommer getColisEnStock et se trouve dans stock.js et rapport.js
**A3**Non. genererRapport trie le tableau original par poids décroissant avec sort(), qui le modifie en place. Le premier colis devient CX-1003 (24,4 kg) ; avant, c’était CX-1001.En React, muter ainsi un tableau d’état ou une prop peut empêcher la détection du changement et provoquer des affichages ou comportements inattendus.
