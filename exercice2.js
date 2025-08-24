function largestprefix() {
    // déclaration
    let t = parseInt(prompt("donnez la taille du tableau"), 10);

    let array = [];
    if (t <= 0 || isNaN(t)) {
        console.log("veuillez entrer une taille valide");
        return "";
    }

    // remplissage
    for (let i = 0; i < t; i++) {
        let value = prompt("donnez une chaine de caractères ");
        if (value) {
            array.push(value);
        }
    }

    // si tableau vide
    if (array.length === 0) return "";

    // On suppose que le préfixe est le 1er mot
    let prefix = array[0];

    // On compare avec les autres
    for (let i = 1; i < array.length; i++) {
        while (array[i].indexOf(prefix) !== 0) {
            // on réduit le prefix
            prefix = prefix.slice(0, -1);
            if (prefix === "") return "";
        }
    }

    console.log("Le plus grand préfixe commun est :", prefix);
    return prefix;
}
