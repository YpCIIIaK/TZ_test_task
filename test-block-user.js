const http = require('http');

// Токен обычного пользователя (id=1)
const userToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOjEsImVtYWlsIjoidGVzdEBleGFtcGxlLmNvbSIsInJvbGUiOiJ1c2VyIiwiaWF0IjoxNzc4NTkzMTgxLCJleHAiOjE3Nzg2Nzk1ODF9.FvCsOrDLU1KLqZpQabyEDLVAXY5maSpynY0u0_hmtWQ';

// Блокировка пользователем самого себя
const data1 = JSON.stringify({
  isActive: false
});

const options1 = {
  hostname: 'localhost',
  port: 3000,
  path: '/users/1/block',
  method: 'PATCH',
  headers: {
    'Content-Type': 'application/json',
    'Content-Length': data1.length,
    'Authorization': `Bearer ${userToken}`
  }
};

console.log('Test 1: User blocking themselves');
const req1 = http.request(options1, (res) => {
  let body = '';
  res.on('data', (chunk) => { body += chunk; });
  res.on('end', () => {
    console.log('Status:', res.statusCode);
    console.log('Response:', body);
    
    // Test 2: Admin unblocking user (using admin token)
    const adminToken = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOjIsImVtYWlsIjoiYWRtaW5AZXhhbXBsZS5jb20iLCJyb2xlIjoiYWRtaW4iLCJpYXQiOjE3Nzg1OTMyNTksImV4cCI6MTc3ODY3OTY1OX0.ozZykQkQG8pHEJV6Voo-XOH2N7sCqR55S2NJkpmIr8A';
    
    const data2 = JSON.stringify({
      isActive: true
    });
    
    const options2 = {
      hostname: 'localhost',
      port: 3000,
      path: '/users/1/block',
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': data2.length,
        'Authorization': `Bearer ${adminToken}`
      }
    };
    
    console.log('\nTest 2: Admin unblocking user');
    const req2 = http.request(options2, (res2) => {
      let body2 = '';
      res2.on('data', (chunk) => { body2 += chunk; });
      res2.on('end', () => {
        console.log('Status:', res2.statusCode);
        console.log('Response:', body2);
      });
    });
    
    req2.on('error', (e) => console.error('Error:', e.message));
    req2.write(data2);
    req2.end();
  });
});

req1.on('error', (e) => console.error('Error:', e.message));
req1.write(data1);
req1.end();