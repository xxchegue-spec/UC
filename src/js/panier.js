function ajouterAuPanier(nom, prix) {
    let panier = JSON.parse(localStorage.getItem("panier")) || [];

    let produit = panier.find(p => p.nom === nom);

    if (produit) {
        produit.quantite += 1;
    } else {
        panier.push({
            nom: nom,
            prix: prix,
            quantite: 1
        });
    }

    localStorage.setItem("panier", JSON.stringify(panier));
}
