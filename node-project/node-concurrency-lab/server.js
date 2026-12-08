
const express = require('express');
const { Worker } = require('worker_threads');
const { fork } = require('child_process');
const path = require('path');

const app = express();
const PORT = 3000;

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

// 1. MAIN THREAD: BLOCKING
app.get('/blocking', (req, res) => {
    const start = Date.now();
    const count = calculatePrimes(5000000);
    const time = Date.now() - start;

    console.log(`Blocking task completed in ${time} ms`);

    res.json({ method: 'Main thread', count, time });
});

// 2. WORKER THREAD
app.get('/worker', (req, res) => {
    const start = Date.now();

    const worker = new Worker(path.join(__dirname, 'worker.js'), {
        workerData: 5000000
    });

    worker.on('message', (count) => {
        const time = Date.now() - start;
        console.log(`Worker task completed in ${time} ms`);

        res.json({ method: 'Worker thread', count, time });
    });

    worker.on('error', (err) => {
        res.status(500).send(err.message);
    });
});

// 3. CHILD PROCESS
app.get('/child', (req, res) => {
    const start = Date.now();

    const child = fork(path.join(__dirname, 'child.js'));

    child.send(5000000);

    child.on('message', (count) => {
        const time = Date.now() - start;
        console.log(`Child process completed in ${time} ms`);

        res.json({ method: 'Child process', count, time });
        child.kill();
    });

    child.on('error', (err) => {
        res.status(500).send(err.message);
    });
});

// 4. FAST REQUEST
app.get('/fast', (req, res) => {
    console.log('Fast request received');
    res.send('Fast request completed!');
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
