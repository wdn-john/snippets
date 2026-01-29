import React from "react";
import { db } from "@/db";
import { notFound } from "next/navigation";
import SnippetEditForm from "@/components/snippet-edit-form";

interface SnippetEditPageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function SnippetEditPage(props: SnippetEditPageProps) {
  const { id: idString } = await props.params;
  const id = parseInt(idString);
  const snippet = await db.snippet.findFirst({
    where: { id: id },
  });
  if(!snippet) {
    return notFound();
  }
  return <div><SnippetEditForm snippet={snippet} /></div>;
}
