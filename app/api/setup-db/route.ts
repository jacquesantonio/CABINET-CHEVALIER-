import { NextResponse } from "next/server"
import { createServerSupabaseClient } from "@/lib/supabase"

export async function GET() {
  try {
    const supabase = createServerSupabaseClient()

    // Create the stored procedure for creating the newsletter table
    const createProcedure = `
      CREATE OR REPLACE FUNCTION create_newsletter_table()
      RETURNS void AS $$
      BEGIN
        CREATE TABLE IF NOT EXISTS newsletter_subscribers (
          id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
          email TEXT NOT NULL UNIQUE,
          language TEXT NOT NULL DEFAULT 'fr',
          status TEXT NOT NULL DEFAULT 'active',
          created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
          updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
        );
        
        CREATE INDEX IF NOT EXISTS idx_newsletter_subscribers_email ON newsletter_subscribers(email);
        CREATE INDEX IF NOT EXISTS idx_newsletter_subscribers_status ON newsletter_subscribers(status);
        
        COMMENT ON TABLE newsletter_subscribers IS 'Stores email addresses of newsletter subscribers';
      END;
      $$ LANGUAGE plpgsql;
    `

    // Execute the SQL to create the procedure
    const { error: procedureError } = await supabase.rpc("create_newsletter_table")

    if (procedureError && !procedureError.message.includes("does not exist")) {
      // If the error is not about the function not existing, create it
      const { error } = await supabase.sql(createProcedure)
      if (error) {
        return NextResponse.json({ success: false, error: error.message }, { status: 500 })
      }

      // Try to execute the function again
      await supabase.rpc("create_newsletter_table")
    }

    return NextResponse.json({ success: true, message: "Database setup completed" })
  } catch (error) {
    console.error("Database setup error:", error)
    return NextResponse.json({ success: false, error: "Failed to set up database" }, { status: 500 })
  }
}

