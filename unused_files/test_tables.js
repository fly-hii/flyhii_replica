const mysql = require('mysql2/promise');

async function testTables() {
  try {
    const connection = await mysql.createConnection({
      host: "database-1-health1.c56cq6suac49.ap-south-1.rds.amazonaws.com",
      port: 3306,
      user: "flyhii_user",
      password: "Flyhii@2024",
      database: "Flyhii_db",
    });
    console.log("Connection successful!");
    const [rows] = await connection.query("SHOW TABLES;");
    console.log("Tables:", rows);
    await connection.end();
  } catch (error) {
    console.error("Connection/Query failed:", error);
  }
}

testTables();
