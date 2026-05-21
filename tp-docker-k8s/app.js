const http = require('http');

const PORT = process.env.PORT || 3000;
const ENV_NAME = process.env.ENV_NAME || 'production';

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end(`Hello World! Running in ${ENV_NAME} on port ${PORT}\n`);
});

server.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
