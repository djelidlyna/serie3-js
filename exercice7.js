function countDigits() {
    let n = prompt("Entrez un nombre :");

    if (n === null || n.trim() === "" || isNaN(n)) {
        console.log("Veuillez entrer un nombre valide.");
        return;
    }

    // On enlève le signe éventuel (-) avant de compter si le nombre etait negatif
    let digits = n.replace("-", "").length;

    console.log("Le nombre de chiffres est :", digits);
    return digits;
}
