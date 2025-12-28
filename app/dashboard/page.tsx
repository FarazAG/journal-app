// import { createClient } from "@/utils/supabase/server";
// import { redirect } from "next/navigation";
import { getUserNotes } from "./actions";
import DashboardView from "./DashboardView";

export default async function Home() {
  const notes = await getUserNotes();

  return <DashboardView notes={notes} />;
}
