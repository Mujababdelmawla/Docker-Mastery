const http = require('http');

const API_URL = process.env.API_URL || 'http://api:5000';

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/html' });
  res.end(`
    <html>
      <body style="font-family: sans-serif;">
        <h1>Frontend Service</h1>
        <p>This frontend is configured to talk to the API at: <b>${API_URL}</b></p>
        <p>In a real app, this page would fetch data from that URL client-side or server-side.</p>
      </body>
    </html>
  `);
});

server.listen(3000, '0.0.0.0', () => {
  console.log('Frontend listening on port 3000, API_URL=' + API_URL);
});
