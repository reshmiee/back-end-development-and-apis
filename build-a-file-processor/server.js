// fs module 

// const fs = require('fs');
//console.log(fs);

// const data = fs.readFileSync("assets/poem.txt");
// console.log(data);

// const data = fs.readFileSync("assets/poem.txt", { encoding: "utf8"});
// console.log(data);

// const data = fs.readFile("assets/poem.txt", {encoding: "utf8"}, (err, data) => {
//     console.log(data);
// });

// const fsPromises = require("fs/promises");
// async function main(){
//     const data = await fsPromises.readFile("assets/poem.txt", {encoding: "utf8"});
//     console.log(data);
// }
// main();

// this works but you dont need to write it though, why declare it with a variable if you're not going to print it through console.log
// const data = fs.writeFileSync("assets/output.txt", "Hello, freeCodeCamp!");

//fs.writeFileSync("assets/output.txt", "Hello, freeCodeCamp!");
//fs.appendFileSync("assets/output.txt", "\nI have more to say I think I guesss");

// const exists = fs.existsSync("assets/output.txt");
// console.log(exists);

// const entries = fs.readdirSync("assets");
// console.log(entries);

// const buf = Buffer.from("Hello, Node!");
// console.log(buf);
// console.log(buf.toString('hex'));
// console.log(buf.toString('base64'));

// const buf = Buffer.alloc(8, 0xff);
// console.log(buf);

// const decoded = Buffer.from("ZnJlZUNvZGVDYW1w","base64").toString("utf8");
// console.log(decoded);

///////////////////////////////////////////////////////
// crypto module

// const crypto = require("crypto");

// const hash = crypto.createHash("sha256").update("freeCodeCamp").digest("hex");
// console.log(hash);

// const random = crypto.randomBytes(16).toString("hex");
// console.log(random);

// const id = crypto.randomUUID();
// console.log(id);
///////////////////////////////////////////////////////
// os module

// const os = require('os');

// console.log(os.platform());
// console.log(os.arch());
// console.log(os.hostname());
// console.log(os.totalmem());
// console.log(os.freemem());
// console.log(os.uptime());
//console.log(os.cpus().length);

///////////////////////////////////////////////////////
// path module

// const path = require("path");

// const filePath = path.join(__dirname, "assets", "poem.txt");
// console.log(filePath);

// console.log(path.basename(filePath));
// console.log(path.dirname(filePath));
// console.log(path.extname(filePath));

// console.log(path.join("assets","..","server.js"));
// console.log(path.resolve("assets", "..", "server.js"));

// const parts = path.parse("/home/user/assets/poem.txt");
// console.log(parts);
///////////////////////////////////////////////////////
// process global object 

// console.log(process.version);
// console.log(process.platform);
// console.log(process.env.NODE_ENV);

// console.log(process.argv);

// process.stdout.write("Hello from stdout\n");
// process.stderr.write("Hello from stderr\n");
///////////////////////////////////////////////////////
// stream module

// const fs = require("fs");

// const readable = fs.createReadStream("assets/poem.txt",{encoding:"utf8"});
// readable.on("data", (chunk) => {
//     console.log(chunk);
// });
// readable.on("end", () => {
//     console.log("Done reading");
// });

// const writable = fs.createWriteStream("assets/stream-output.txt");
// writable.write("First chunk\n");
// writable.write("Second chunk\n");
// writable.end();

// const readable = fs.createReadStream("assets/poem.txt");
// const writable = fs.createWriteStream("assets/stream-output.txt");
// readable.pipe(writable);
///////////////////////////////////////////////////////