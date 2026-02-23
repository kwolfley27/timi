import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.SUPABASE_URL!;
const supabaseAnonKey = process.env.SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// TODO: Define your database types here as you build out the schema.
// Suggested tables:
//   users        — phone_number (pk), created_at, name, ...
//   messages     — id, user_phone, role ('user'|'assistant'), content, created_at
