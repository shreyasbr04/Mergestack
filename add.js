const http = require("http");
const url = require("url");

const server = http.createServer((req, res) => {
  const queryObject = url.parse(req.url, true).query;
  let a = Number(queryObject.a);
  let b = Number(queryObject.b);

  res.writeHead(200, { "Content-Type": "text/plain" });

  if (!isNaN(a) && !isNaN(b)) {
    let sum = a + b;
    res.end(`Sum is: ${sum}`);
  } else {
    res.end("Please provide numbers like this: http://localhost:3000/?a=10&b=20");
  }
});

server.listen(3000, () => {
  console.log("Server running at http://localhost:3000/");
});
    