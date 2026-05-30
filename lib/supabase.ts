import { createClient } from "@supabase/supabase-js";
import type { Course } from "@/types";

/**
 * Server-side Supabase client.
 * Used exclusively inside Server Components — never imported on the client.
 */
function createServerClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !key) {
    throw new Error(
      "Missing Supabase environment variables. " +
        "Copy .env.example to .env.local and fill in your values."
    );
  }

  return createClient(url, key);
}

export async function getCourses(): Promise<Course[]> {
  const supabase = createServerClient();

  const { data, error } = await supabase
    .from("courses")
    .select("id, title, progress, icon_name, created_at")
    .order("created_at", { ascending: true });

  if (error) {
    console.error("[Supabase] getCourses error:", error.message);
    throw new Error(error.message);
  }

  return data ?? [];
}
