"use client";

import Link from "next/link";
import { signout } from "../login/actions";
import { Plus, LogOut, Search, X } from "lucide-react";
import { createClient } from "@/utils/supabase/client";
import { useMemo, useState } from "react";

type Note = {
  id: string;
  title: string;
  content: any;
  created_at: string;
  updated_at: string;
  is_archived: boolean;
  is_pinned: boolean;
  tags: string[];
  encrypted: boolean;
};

type DashboardViewProps = {
  notes: Note[];
};

export default function DashboardView({ notes }: DashboardViewProps) {
  const supabase = createClient();

  const [searchTerm, setSearchTerm] = useState("");

  const filteredNotes = useMemo(() => {
    if (!searchTerm) return notes;

    return notes.filter((note) =>
      note.title.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [notes, searchTerm]);

  return (
    <div className="min-h-screen bg-linear-to-br from-[#0a0a0a] via-[#141414] to-[#1c1c1c] text-gray-100 flex flex-col">
      <header className=" px-8 py-5 border-b border-[#2a2a2a] backdrop-blur-lg">
        <div className="flex justify-between items-center">
          <h1 className="text-2xl font-semibold tracking-tight text-white select-none ">
            Journal
          </h1>
          <button
            className="bg-[#1e1e1e] hover:bg-[#2a2a2a] border border-[#2a2a2a] px-4 py-2 text-sm text-gray-300 transition-all"
            onClick={() => signout()}
          >
            <LogOut className="inline mr-2 h-4 w-4" />
            Sign out
          </button>
        </div>
        <div className="flex items-center bg-[#121212] border border-[#2a2a2a] px-3 py-2.5 w-60 mt-4">
          <Search size={18} className=" text-gray-500 mr-2 " />
          <input
            type="text"
            placeholder="Search notes..."
            className="bg-transparent text-sm text-gray-200 w-full focus:outline-none placeholder-gray-500"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </header>

      {/* Main */}
      <main className="flex-1 px-8 py-8 max-w-6xl mx-auto w-full">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-lg font-medium text-gray-300">Your Notes</h2>
          <Link
            href={`/dashboard/new`}
            className="flex items-center gap-2 bg-[#202020] hover:bg-[#2b2b2b] border border-[#333] px-4 py-2.5 text-sm text-gray-200 transition-all"
          >
            <Plus className="h-4 w-4" />
            New Note
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredNotes.map((note) => (
            <div
              key={note.id}
              className="group bg-[#141414] border border-[#2b2b2b] p-5 hover:border-[#444] hover:bg-[#1a1a1a] transition-all cursor-pointer relative"
            >
              <Link href={`/dashboard/${note.id}`}>
                <h3 className="text-gray-100 font-medium text-lg mb-2 group-hover:text-white transition-colors">
                  {note.title}
                </h3>
                <p className="text-sm text-gray-500 line-clamp-2 leading-snug">
                  Created at: {new Date(note.created_at).toLocaleDateString()}
                </p>
                <div className="mt-4 h-px bg-linear-to-r from-transparent via-[#333] to-transparent"></div>
                <p className="text-xs text-gray-600 mt-3">
                  Last edited: {new Date(note.updated_at).toLocaleDateString()}
                </p>
              </Link>

              <button
                onClick={async (e) => {
                  e.stopPropagation();
                  e.preventDefault();

                  const confirmed = confirm("Delete this note?");
                  if (!confirmed) return;

                  const { error } = await supabase
                    .from("notes")
                    .delete()
                    .eq("id", note.id);
                  if (error) console.error("Failed to delete note:", error);
                  else window.location.reload();
                }}
                className="absolute top-6 right-3 text-gray-400 hover:cursor-pointer hover:text-gray-100 "
              >
                <X size={18} />
              </button>
            </div>
          ))}
        </div>
      </main>

      {/* Footer */}
      <footer className="text-center text-xs text-gray-600 py-5 border-t border-[#2a2a2a]">
        © {new Date().getFullYear()} Journal. Built for clarity.
      </footer>
    </div>
  );
}
