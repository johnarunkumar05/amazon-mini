
function calculatePrimes(limit) {
    let count = 0;

    for (let num = 2; num <= limit; num++) {
        let isPrime = true;

        for (let i = 2; i * i <= num; i++) {
            if (num % i === 0) {
                isPrime = false;
                break;
            }
        }

        if (isPrime) count++;
    }

    return count;
}

process.on('message', (limit) => {
    const result = calculatePrimes(limit);
    process.send(result);
});
