"use client";
import React from "react";
import type { Snippet } from "@prisma/client";
import Editor from "@monaco-editor/react";
import * as actions from "@/actions";

interface SnippetEditFormProps {
  snippet: Snippet;
}

function SnippetEditForm({ snippet }: SnippetEditFormProps) {
  const [code, setCode] = React.useState(snippet.code);

  const handleEditorChange = (value: string = "") => {
    setCode(value);
  };

  const editSnippetAction = actions.editSnippet.bind(null, snippet.id, code);

  return (
    <div>
      <Editor
        height="20vh"
        theme="vs-dark"
        defaultLanguage="javascript"
        defaultValue={snippet.code}
        options={{ minimap: { enabled: false } }}
        onChange={handleEditorChange}
      />
      <form action={editSnippetAction} className="mt-4">
        <button type="submit" className="rounded p-2 bg-blue-200">
          Save Changes
        </button>
      </form>
    </div>
  );
}

export default SnippetEditForm;
