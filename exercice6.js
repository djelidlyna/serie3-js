function fibonacciSequence() {
    // Demander un nombre à l'utilisateur
    let n = parseInt(prompt("Entrez un nombre : "), 10);

    if (isNaN(n) || n < 0) {
        console.log("Veuillez entrer un nombre valide.");
        return;
    }

    let fib = [0, 1]; // Début de la suite

    // Génération tant que le prochain nombre est ≤ n
    while (true) {
        let next = fib[fib.length - 1] + fib[fib.length - 2];
        if (next > n) break;
        fib.push(next);
    }

    console.log("Suite de Fibonacci jusqu'à " + n + " :", fib.join(", "));
    return fib;
}

