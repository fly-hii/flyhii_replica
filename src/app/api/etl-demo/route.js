import pool, { initDb } from "@/lib/db";
import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    // Ensure the db is initialized (tables exist)
    await initDb();

    const body = await req.json();
    const { name, company, email, phone, industry, docType, volume } = body;

    if (!name || !company || !email || !industry || !docType) {
      return NextResponse.json({ message: "Missing required fields" }, { status: 400 });
    }

    const connection = await pool.getConnection();
    
    try {
      await connection.query(
        `INSERT INTO etl_demo_requests (name, company, email, phone, industry, doc_type, volume)
         VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [name, company, email, phone || null, industry, docType, volume || null]
      );
      
      return NextResponse.json({ message: "Demo request saved successfully" }, { status: 201 });
    } finally {
      connection.release();
    }
  } catch (error) {
    console.error("Error saving ETL demo request:", error);
    return NextResponse.json({ message: "Internal server error" }, { status: 500 });
  }
}
