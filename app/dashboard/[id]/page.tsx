import { SimpleEditor } from "@/components/tiptap-templates/simple/simple-editor";
import { createClient } from "@/utils/supabase/server";

interface PageProps {
  params: {
    id: string;
  };
}

export default async function Page({ params }: PageProps) {
  const param = await params;
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  let note;

  if (param.id === "new") {
    const { data, error } = await supabase
      .from("notes")
      .insert([
        {
          title: "",
          content: {},
          user_id: user?.id,
        },
      ])
      .select("*")
      .single();
    if (error || !data) {
      console.log(error);
      return <div>Failed to create note</div>;
    }
    note = data;
  } else {
    const { data, error } = await supabase
      .from("notes")
      .select("*")
      .eq("id", param.id)
      .single();

    if (error || !data) {
      return <div>Note not found</div>;
    }
    note = data;
  }
  return (
    <SimpleEditor
      noteTitle={note.title}
      initialContent={note.content}
      noteId={note.id}
    />
  );
}
