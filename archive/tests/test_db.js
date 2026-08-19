const mysql = require('mysql2/promise');

async function testDb() {
  try {
    const connection = await mysql.createConnection({
      host: "database-1-health1.c56cq6suac49.ap-south-1.rds.amazonaws.com",
      port: 3306,
      user: "flyhii_user",
      password: "Flyhii@2024",
      database: "Flyhii_db",
      connectTimeout: 5000
    });
    console.log("Connection successful!");
    await connection.end();
  } catch (error) {
    console.error("Connection failed:", error);
  }
}

testDb();
