const http = require('http');

// Токен из предыдущего теста
const token = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOjEsImVtYWlsIjoidGVzdEBleGFtcGxlLmNvbSIsInJvbGUiOiJ1c2VyIiwiaWF0IjoxNzc4NTkzMTgxLCJleHAiOjE3Nzg2Nzk1ODF9.FvCsOrDLU1KLqZpQabyEDLVAXY5maSpynY0u0_hmtWQ';

const options = {
  hostname: 'localhost',
  port: 3000,
  path: '/users/1',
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