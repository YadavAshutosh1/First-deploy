const http = require("http");

const PORT = process.env.PORT || 5000;

const server = http.createServer((req,res)=>{
  res.end("Node Live Server 🚀");
});

server.listen(PORT, ()=>{
  console.log("Server running");
});