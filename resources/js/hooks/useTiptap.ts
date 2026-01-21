import { useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Image from "@tiptap/extension-image";
import Link from "@tiptap/extension-link";
import { TextStyle } from "@tiptap/extension-text-style";
import { Color } from "@tiptap/extension-color";
import { Highlight } from "@tiptap/extension-highlight";

interface UseTiptapProps {
    content?: string;
    onChange?: (html: string) => void;
    readOnly?: boolean;
}

export function useTiptap({
    content = "",
    onChange,
    readOnly = false,
}: UseTiptapProps) {
    return useEditor({
        extensions: [
            StarterKit.configure({
                link: false,
            }),
            TextStyle,
            Color,
            Highlight.configure({ multicolor: true }),
            Image.configure({ inline: true, allowBase64: true }),
            Link.configure({
                openOnClick: false,
                HTMLAttributes: {
                    target: "_blank",
                    rel: "noopener noreferrer",
                },
            }),
        ],
        content,
        editable: !readOnly,
        editorProps: {
            attributes: {
                class: "prose prose-sm sm:prose-base focus:outline-none min-h-[400px] p-4 max-w-none",
            },
        },
        onUpdate: ({ editor }) => onChange?.(editor.getHTML()),
    });
}
