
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

//MAIN THREAD
app.get('/blocking', (req, res) => {
    const start = Date.now();
    const count = calculatePrimes(5000000);
    const time = Date.now() - start;

    console.log(`Blocking task completed in ${time} ms`);

    res.json({ method: 'Main thread', count, time });
});

//WORKER THREAD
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

//CHILD PROCESS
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


//multiworker 
app.get('/multi-worker', (req, res) => {
    const start = Date.now();

    const worker1 = new Worker(path.join(__dirname, 'multi-worker.js'), {
        workerData: { start: 2, end: 2500000 }
    });

    const worker2 = new Worker(path.join(__dirname, 'multi-worker.js'), {
        workerData: { start: 2500001, end: 5000000 }
    });

    const results = [];

    worker1.on('message', (count) => {
        results[0] = count;
        checkCompletion();
    });

    worker2.on('message', (count) => {
        results[1] = count;
        checkCompletion();
    });

    function checkCompletion() {
        if (results.length === 2) {
            res.json({
                method: 'Two workers',
                worker1: results[0],
                worker2: results[1],
                totalPrimes: results[0] + results[1],
                time: Date.now() - start
            });
        }
    }

    worker1.on('error', err => res.status(500).send(err.message));
    worker2.on('error', err => res.status(500).send(err.message));
});

//FAST REQUEST
app.get('/fast', (req, res) => {
    console.log('Fast request received');
    res.send('Fast request completed!');
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
    console.log("http://localhost:3000/blocking");
    console.log("http://localhost:3000/worker");
    console.log("http://localhost:3000/child");
    console.log("http://localhost:3000/fast");
    console.log("http://localhost:3000/multi-worker");
});
