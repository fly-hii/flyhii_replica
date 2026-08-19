import { NextResponse } from "next/server";
import pool, { initDb } from "@/lib/db";
import fs from "fs/promises";
import path from "path";
import os from "os";

// Flag to track database initialization
let dbInitialized = false;

export async function POST(request) {
  try {
    // Lazy initialize the database table on first request
    if (!dbInitialized) {
      await initDb();
      dbInitialized = true;
    }

    // Determine content type of request
    const contentType = request.headers.get("content-type") || "";
    let name = "";
    let email = "";
    let subject = "";
    let message = "";

    if (contentType.includes("form-data") || contentType.includes("application/x-www-form-urlencoded")) {
      const formData = await request.formData();
      name = formData.get("name") || "";
      email = formData.get("email") || "";
      subject = formData.get("subject") || "";
      message = formData.get("message") || "";
    } else {
      const body = await request.json();
      name = body.name || "";
      email = body.email || "";
      subject = body.subject || "";
      message = body.message || "";
    }

    // Insert the submission details into the contact_submissions table
    try {
      await pool.query(
        "INSERT INTO contact_submissions (name, email, subject, message) VALUES (?, ?, ?, ?)",
        [name, email, subject, message]
      );
      console.log("Contact submission saved to MySQL database:", { name, email, subject, message });
    } catch (dbError) {
      console.error("MySQL database error, falling back to local JSON file:", dbError);
      
      const fallbackFilePath = path.join(os.tmpdir(), "contact_submissions.json");
      const newSubmission = {
        name,
        email,
        subject,
        message,
        timestamp: new Date().toISOString()
      };
      
      let submissions = [];
      try {
        const fileContent = await fs.readFile(fallbackFilePath, 'utf8');
        submissions = JSON.parse(fileContent);
      } catch (fileError) {
        // File might not exist yet, which is fine
      }
      
      submissions.push(newSubmission);
      await fs.writeFile(fallbackFilePath, JSON.stringify(submissions, null, 2));
      console.log("Contact submission saved to local JSON file.");
    }

    // Return success to the client
    return NextResponse.json({
      success: true,
      message: "Your message has been sent. Thank you!",
    });
  } catch (error) {
    console.error("Error processing contact form submission:", error);
    return NextResponse.json(
      { success: false, error: "Failed to process message." },
      { status: 500 }
    );
  }
}
