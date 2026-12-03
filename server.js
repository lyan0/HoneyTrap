const http = require('http');
const fs = require('fs');
const path = require('path');

const attempts = [];
let clients = [];

const server = http.createServer((req, res) => {
    if (req.method === 'POST' && req.url === '/api/login') {
        let body = '';
        req.on('data', c => body += c);
        req.on('end', () => {
            try {
                const d = JSON.parse(body);
                const a = {
                    username: d.username,
                    password: d.password,
                    ip: req.socket.remoteAddress.replace('::ffff:', ''), // Normalize IPv4-mapped IPv6 addresses
                    time: new Date().toLocaleString('en-US', {
                        timeZone: 'asia/Riyadh',
                        year: 'numeric',
                        month: '2-digit',
                        day: '2-digit',
                        hour: '2-digit',
                        minute: '2-digit',
                        second: '2-digit',
                        hour12: false
                    })
                };
                attempts.push(a);
                console.log('Tries: ', a.username, '|', a.password);

                // Notify all connected clients
                clients.forEach(c => c.write(`data: ${JSON.stringify(a)}\n\n`));

                // Respond with a fake error message
                res.writeHead(401, { 'Content-Type': 'application/json' });
                res.end('{"success":false}');
            } catch (error) {
                console.error('Error parsing JSON:', error.message);
                res.writeHead(400, { 'Content-Type': 'application/json' });
                res.end('{"success":false, "error":"Invalid JSON"}');
            }
        });
        return;
    }

    if (req.url === '/events') {
        res.writeHead(200, {
            'Content-Type': 'text/event-stream',
            'Cache-Control': 'no-cache',
            'Connection': 'keep-alive'
        });

        // Send all previous attempts to the client
        attempts.forEach(a => res.write(`data: ${JSON.stringify(a)}\n\n`));

        // Add the client to the list of connected clients
        clients.push(res);

        // Remove the client when the connection is closed
        req.on('close', () => {
            clients = clients.filter(c => c !== res);
        });
        return;
    }

    // Serve static files
    let file = req.url === '/' ? '/login.html' : req.url;
    const mimeTypes = {
        '.html': 'text/html',
        '.css': 'text/css',
        '.js': 'application/javascript',
        '.json': 'application/json',
        '.png': 'image/png',
        '.jpg': 'image/jpeg',
        '.gif': 'image/gif'
    };
    const ext = path.extname(file);
    const contentType = mimeTypes[ext] || 'application/octet-stream';

    fs.readFile(path.join(__dirname, file), (err, data) => {
        if (err) {
            res.writeHead(404);
            res.end('Not found');
            return;
        }
        res.writeHead(200, { 'Content-Type': contentType });
        res.end(data);
    });
});

server.listen(3000, () => {
    console.log('');
    console.log('running');
    console.log('   http://localhost:3000/login.html');
    console.log('   http://localhost:3000/monitor.html');
    console.log('');
});