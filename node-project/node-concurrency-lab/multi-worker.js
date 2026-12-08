
const { workerData, parentPort } = require('worker_threads');

function calculatePrimes(start, end) {
    let count = 0;

    for (let num = start; num <= end; num++) {
        let isPrime = true;

        for (let i = 2; i * i <= num; i++) {
            if (num % i === 0) {
                isPrime = false;
                break;
            }
        }

        if (isPrime) {
            count++;
        }
    }

    return count;
}

// Receive the range assigned by the main thread
const { start, end } = workerData;

// Calculate primes in that range
const result = calculatePrimes(start, end);

// Send result back to main thread
parentPort.postMessage(result);
