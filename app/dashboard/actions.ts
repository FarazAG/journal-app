"use server";
import { createClient } from "@/utils/supabase/server";

export async function getUserNotes() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("notes")
    .select("*")
    .order("updated_at", { ascending: false });

  if (error) throw new Error(error.message);
  return data;
}
