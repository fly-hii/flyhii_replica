import pool, { initDb } from "@/lib/db";
import { NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";
import os from "os";

export async function POST(req) {
  try {
    // Ensure the db is initialized (tables exist)
    await initDb();

    const body = await req.json();
    const { name, company, email, phone, industry, docType, volume } = body;

    if (!name || !company || !email) {
      return NextResponse.json({ message: "Missing required fields" }, { status: 400 });
    }

    try {
      const connection = await pool.getConnection();
      try {
        await connection.query(
          `INSERT INTO etl_demo_requests (name, company, email, phone, industry, doc_type, volume)
           VALUES (?, ?, ?, ?, ?, ?, ?)`,
          [name, company, email, phone || null, industry || null, docType || null, volume || null]
        );
        console.log("Demo request saved to MySQL database:", { name, company, email });
      } finally {
        connection.release();
      }
    } catch (dbError) {
      console.error("MySQL database error, falling back to local JSON file:", dbError);
      
      const fallbackFilePath = path.join(os.tmpdir(), "etl_demo_requests.json");
      const newRequest = {
        name,
        company,
        email,
        phone,
        industry,
        docType,
        volume,
        timestamp: new Date().toISOString()
      };
      
      let requests = [];
      try {
        const fileContent = await fs.readFile(fallbackFilePath, 'utf8');
        requests = JSON.parse(fileContent);
      } catch (fileError) {
        // File might not exist yet, which is fine
      }
      
      requests.push(newRequest);
      await fs.writeFile(fallbackFilePath, JSON.stringify(requests, null, 2));
      console.log("Demo request saved to local JSON file.");
    }
    
    return NextResponse.json({ message: "Demo request saved successfully" }, { status: 201 });
  } catch (error) {
    console.error("Error saving ETL demo request:", error);
    return NextResponse.json({ message: "Internal server error" }, { status: 500 });
  }
}
