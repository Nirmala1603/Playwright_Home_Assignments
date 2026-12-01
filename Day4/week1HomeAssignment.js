function isPrime(num) {
    if (num < 2) {          
        return false;
    }
    for (let i = 2; i * i <= num; i++) {
        if (num % i == 0) {
            return false;
        }
    }
    return true;
}

let primes = "";
for (let n = 1; n <= 100; n++) {
    if (isPrime(n)) {
        if (primes !== "") {
            primes += ", ";
        }
        primes += n;
    }
}
console.log("Prime numbers from 1 to 100: " + primes);