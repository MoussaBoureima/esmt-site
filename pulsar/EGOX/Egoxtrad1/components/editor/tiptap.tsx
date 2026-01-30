"use client";

import Link from "@tiptap/extension-link";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import React from "react";
import Toolbar from "./toolbar";

type TiptapProps = {
  description: string;
  onChange: (richText: string) => void;
};

const Tiptap: React.FC<TiptapProps> = ({ description, onChange }) => {
  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        bulletList: {
          HTMLAttributes: {
            class: "list-disc pl-8",
          },
        },
        heading: {
          levels: [2],
          HTMLAttributes: {
            class: "text-2xl font-bold",
          },
        },
      }),
      Link.configure({
        autolink: true, // Automatically convert URLs into links
        openOnClick: true, // Open link on click
        linkOnPaste: true, // Automatically link URLs when pasted
        HTMLAttributes: {
          class: "text-blue-500 underline hover:text-blue-700",
        },
      }),
    ],
    content: description,
    editorProps: {
      attributes: {
        class:
          "rounded-md text-input min-w-full bg-white !text-black focus-visible:outline-none border min-h-[150px] p-2 border-input",
      },
    },
    onUpdate: ({ editor }) => {
      onChange(editor.getHTML());
    },
    immediatelyRender: false,
  });

  return (
    <div className="flex flex-col justify-stretch min-h-[150px]">
      <Toolbar editor={editor} />
      <EditorContent editor={editor} />
    </div>
  );
};

export default Tiptap;
