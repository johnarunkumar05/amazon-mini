const http=requre('http')
const user =[{name:'John',age:20},{name:'Jane',age:22},{name:'Bob',age:19}]
const server = http.createServer((req,res)=>{
    res.setHeader('content-type','text/html')
    if (req.method==='GET' && req.url==='/'){
        res.write('Hello from Node.js')
        res.end()
    }
    else if (req.method==='GET' && req.url.startsWith('/students/')){
        const name=req.url.split('/')[2]
        const found=user.find(s=>s.name===name)
        if (found){
            res.statusCode=200
            res.write(JSON.stringify(found))
            res.end()
        }
        else{
            res.statusCode=404
            res.write('student not found')
            res.end()
        }
    }
});
server.listen(3000,()=>{
    console.log('Server is running on port 3000')
})


const server1 = http.createServer((req, res) => {
    const url = new URL(req.url, "http://localhost:3000");

    console.log(url.pathname);
    console.log(url.searchParams.get("id"));
    console.log(url.searchParams.get("name"));

    res.end("Received");
});

//server.listen(3000);

//howet to recieve chucks of data
const http = require("http");

const server3 = http.createServer((req, res) => {

    let body = "";

    req.on("data", (chunk) => {
        body += chunk;
    });

    req.on("end", () => {
//when the data has the end thats when we parse the data cause data is not sent fullt but in chunks 
        const user = JSON.parse(body);

        console.log(user);

        res.writeHead(201, {
            "Content-Type": "application/json"
        });

        res.end(JSON.stringify({
            message: "User created",
            user: user
        }));

    });

});

//server.listen(3000);

//streams
//used to split up chuckls and process serperately
const fs = require("fs");

const stream = fs.createReadStream("data.txt", {
    encoding: "utf8",
    highWaterMark: 10
});

stream.on("data", (chunk) => {
    console.log("Received chunk:", chunk);
});

stream.on("end", () => {
    console.log("Finished reading");
});

//to connect multiple streams together we use pipe method
const fs = require("fs");

const readStream = fs.createReadStream("input.txt");
const writeStream = fs.createWriteStream("output.txt");

readStream.pipe(writeStream);

//backpressure:
//reading gets more info than wrting can write thus memory buffer accumaltes and cauuses memory issue
//.pipe solves this by pausing read stream when destination cannot handle more ata and waits for signal to resume


//tcp
//  module

const net = require("net");

const server4 = net.createServer((socket) => {

    console.log("Client connected!");

    socket.on("data", (data) => {
        console.log("Received:", data.toString());

        socket.write("Message received!");
    });

    socket.on("end", () => {
        console.log("Client disconnected");
    });

});

server4.listen(4000, () => {
    console.log("TCP server running on port 4000");
});

