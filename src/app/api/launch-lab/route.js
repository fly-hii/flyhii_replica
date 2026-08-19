import pool, { initDb } from "@/lib/db";
import { NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";
import os from "os";

// Flag to track database initialization
let dbInitialized = false;

export async function POST(req) {
  try {
    // Lazy initialize the database table on first request
    if (!dbInitialized) {
      await initDb();
      dbInitialized = true;
    }

    const body = await req.json();
    const { college, name, email, phone, role } = body;

    if (!college || !name || !email) {
      return NextResponse.json({ message: "Missing required fields" }, { status: 400 });
    }

    try {
      const connection = await pool.getConnection();
      try {
        await connection.query(
          `INSERT INTO launch_lab_requests (college, name, email, phone, role)
           VALUES (?, ?, ?, ?, ?)`,
          [college, name, email, phone || null, role || null]
        );
        console.log("Launch Lab request saved to MySQL database:", { college, name, email });
      } finally {
        connection.release();
      }
    } catch (dbError) {
      console.error("MySQL database error, falling back to local JSON file:", dbError);
      
      const fallbackFilePath = path.join(os.tmpdir(), "launch_lab_requests.json");
      const newRequest = {
        college,
        name,
        email,
        phone,
        role,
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
      console.log("Launch Lab request saved to local JSON file.");
    }
    
    return NextResponse.json({ message: "Launch Lab request saved successfully" }, { status: 201 });
  } catch (error) {
    console.error("Error saving Launch Lab request:", error);
    return NextResponse.json({ message: "Internal server error" }, { status: 500 });
  }
}
