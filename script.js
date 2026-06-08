
// =========================
// FONCTIONS DE CHAÎNES
// =========================

// Inverser une chaîne
function reverseString(str) {
    return str.split('').reverse().join('');
}

// Compter les caractères
function countCharacters(str) {
    return str.length;
}

// Capitaliser chaque mot
function capitalizeWords(sentence) {
    return sentence
        .split(' ')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
        .join(' ');

// =========================
// FONCTIONS SUR LES TABLEAUX
// =========================

// Trouver le maximum
function findMax(arr) {
    return Math.max(...arr);
}

// Trouver le minimum
function findMin(arr) {
    return Math.min(...arr);
}

// Somme des éléments
function sumArray(arr) {
    return arr.reduce((sum, num) => sum + num, 0);
}

// Filtrer un tableau selon une condition
function filterArray(arr, condition) {
    return arr.filter(condition);
}

// =========================
// FONCTIONS MATHÉMATIQUES
// =========================

// Factoriel
function factorial(n) {
    if (n < 0) return undefined;
    let result = 1;
    for (let i = 2; i <= n; i++) {
        result *= i;
    }
    return result;
}

// Vérifier si un nombre est premier
function isPrime(n) {
    if (n <= 1) return false;
    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0) return false;
    }
    return true;
}

// Suite de Fibonacci
function fibonacci(n) {
    let sequence = [];

    if (n <= 0) return sequence;
    if (n >= 1) sequence.push(0);
    if (n >= 2) sequence.push(1);

    for (let i = 2; i < n; i++) {
        sequence.push(sequence[i - 1] + sequence[i - 2]);
    }

    return sequence;
}