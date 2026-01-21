import { EditorContent } from "@tiptap/react"
import TiptapMenuBar from "./TiptapMenu"
import { useTiptap } from "@/hooks/useTiptap"

interface TiptapEditorProps {
  content?: string
  onChange?: (html: string) => void
  readOnly?: boolean
}

export default function TiptapEditor({
  content,
  onChange,
  readOnly = false,
}: TiptapEditorProps) {
  const editor = useTiptap({ content, onChange, readOnly })

  return (
    <div className="bg-background overflow-hidden rounded-md border">
      {!readOnly && <TiptapMenuBar editor={editor} />}
      <EditorContent editor={editor} />
    </div>
  )
}
