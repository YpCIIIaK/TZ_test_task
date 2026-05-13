const http = require('http');

// Токен админа
const token = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOjIsImVtYWlsIjoiYWRtaW5AZXhhbXBsZS5jb20iLCJyb2xlIjoiYWRtaW4iLCJpYXQiOjE3Nzg1OTMyNTksImV4cCI6MTc3ODY3OTY1OX0.ozZykQkQG8pHEJV6Voo-XOH2N7sCqR55S2NJkpmIr8A';

const options = {
  hostname: 'localhost',
  port: 3000,
  path: '/users',
  method: 'GET',
  headers: {
    'Authorization': `Bearer ${token}`
  }
};

const req = http.request(options, (res) => {
  let body = '';
  res.on('data', (chunk) => {
    body += chunk;
  });
  res.on('end', () => {
    console.log('Status:', res.statusCode);
    console.log('Response:', body);
  });
});

req.on('error', (e) => {
  console.error('Error:', e.message);
});

req.end();