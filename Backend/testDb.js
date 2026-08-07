const mysql = require('mysql2/promise');

const passwords = ['', 'root', 'admin', 'admin123', 'root123', 'mysql', '123456', '1234', 'password', '12345678', 'haris', 'haris123', 'apoorvaa', 'apoorvaa123', 'admin@123', 'root@123', 'password@123'];

async function testPasswords() {
  console.log('Starting MySQL password checks...');
  for (const password of passwords) {
    try {
      const connection = await mysql.createConnection({
        host: 'localhost',
        user: 'root',
        password: password
      });
      console.log(`\nSUCCESS: MySQL Connected as 'root' with password: "${password}"`);
      await connection.end();
      process.exit(0);
    } catch (err) {
      console.log(`Failed password: "${password}" - Error: ${err.code}`);
    }
  }
  console.log('\nCould not connect with default passwords.');
  process.exit(1);
}

testPasswords();
