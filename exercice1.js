function printDiamond(rows) {
    if (typeof rows !== "number" || isNaN(rows) || rows <= 0) {
        console.log("Veuillez entrer un nombre valide et positif.");
        return;
    }

    // Partie supérieure
    for (let i = 1; i <= rows; i++) {
      function printDiamond(rows) {
    if (typeof rows !== "number" || isNaN(rows) || rows <= 0) {
        console.log("Veuillez entrer un nombre valide et positif.");
        return;
    }

    // Partie supérieure (croissante)
    for (let i = 1; i <= rows; i++) {
        let stars = "*".repeat(2 * i - 1);
        console.log(stars);
    }

    // Partie inférieure (décroissante)
    for (let i = rows - 1; i >= 1; i--) {
        let stars = "*".repeat(2 * i - 1);
        console.log(stars);
    }
}

// Exemple d'exécution
printDiamond(5);

        console.log(stars);
    }

    // Partie inférieure 
    for (let i = rows - 1; i >= 1; i--) {
        let stars = "*".repeat(2 * i - 1);
        console.log(stars);
    }
}
