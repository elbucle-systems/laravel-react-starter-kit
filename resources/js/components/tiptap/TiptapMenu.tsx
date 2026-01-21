import { Editor } from "@tiptap/react"
import {
  Bold,
  Italic,
  Heading1,
  Heading2,
  Heading3,
  List,
  ListOrdered,
  Quote,
  Minus,
  Image as ImageIcon,
  Link as LinkIcon,
  Video,
  Code2,
  Palette,
  Highlighter,
} from "lucide-react"

interface TiptapMenuBarProps {
  editor: Editor | null
}

interface MenuButtonProps {
  onClick: () => void
  isActive?: boolean
  title: string
  icon: React.ComponentType<{ size?: number }>
}

function MenuButton({
  onClick,
  isActive = false,
  title,
  icon: Icon,
}: MenuButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      title={title}
      className={`rounded-md p-2 hover:bg-gray-200 dark:hover:bg-gray-700 ${
        isActive ? "bg-gray-200 dark:bg-gray-700" : ""
      }`}
    >
      <Icon size={18} />
    </button>
  )
}

export default function TiptapMenuBar({ editor }: TiptapMenuBarProps) {
  if (!editor) {
    return null
  }

  const addImage = () => {
    const input = document.createElement("input")
    input.type = "file"
    input.accept = "image/*"
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0]
      if (file) {
        const reader = new FileReader()
        reader.onload = (readerEvent) => {
          const base64 = readerEvent.target?.result as string
          editor.chain().focus().setImage({ src: base64 }).run()
        }
        reader.readAsDataURL(file)
      }
    }
    input.click()
  }

  const addLink = () => {
    const previousUrl = editor.getAttributes("link").href
    const url = window.prompt("Enter URL:", previousUrl)

    if (url === null) {
      return
    }

    if (url === "") {
      editor.chain().focus().extendMarkRange("link").unsetLink().run()
      return
    }

    editor.chain().focus().extendMarkRange("link").setLink({ href: url }).run()
  }

  const addYoutube = () => {
    const url = window.prompt("Enter YouTube URL:")
    if (url) {
      editor.commands.setYoutubeVideo({
        src: url,
        width: 640,
        height: 360,
      })
    }
  }

  const addIframe = () => {
    const input = window.prompt("Enter iframe URL or embed code:")
    if (input) {
      let url = input.trim()
      const srcMatch = url.match(/src=["']([^"']+)["']/)
      if (srcMatch && srcMatch[1]) {
        url = srcMatch[1]
      }
      editor.commands.setIframe({ src: url })
    }
  }

  const setTextColor = () => {
    const input = document.createElement("input")
    input.type = "color"
    input.value = "#000000"
    input.onchange = (e) => {
      const color = (e.target as HTMLInputElement).value
      editor.chain().focus().setColor(color).run()
    }
    input.click()
  }

  const setHighlight = () => {
    const input = document.createElement("input")
    input.type = "color"
    input.value = "#ffff00"
    input.onchange = (e) => {
      const color = (e.target as HTMLInputElement).value
      editor.chain().focus().setHighlight({ color }).run()
    }
    input.click()
  }

  return (
    <div className="flex flex-wrap gap-1 border-b border-gray-300 bg-gray-100 p-2 dark:border-gray-600 dark:bg-gray-800">
      <MenuButton
        onClick={() => editor.chain().focus().toggleBold().run()}
        isActive={editor.isActive("bold")}
        title="Bold"
        icon={Bold}
      />
      <MenuButton
        onClick={() => editor.chain().focus().toggleItalic().run()}
        isActive={editor.isActive("italic")}
        title="Italic"
        icon={Italic}
      />
      <MenuButton
        onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
        isActive={editor.isActive("heading", { level: 1 })}
        title="Heading 1"
        icon={Heading1}
      />
      <MenuButton
        onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
        isActive={editor.isActive("heading", { level: 2 })}
        title="Heading 2"
        icon={Heading2}
      />
      <MenuButton
        onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
        isActive={editor.isActive("heading", { level: 3 })}
        title="Heading 3"
        icon={Heading3}
      />
      <MenuButton
        onClick={() => editor.chain().focus().toggleBulletList().run()}
        isActive={editor.isActive("bulletList")}
        title="Bullet List"
        icon={List}
      />
      <MenuButton
        onClick={() => editor.chain().focus().toggleOrderedList().run()}
        isActive={editor.isActive("orderedList")}
        title="Numbered List"
        icon={ListOrdered}
      />
      <MenuButton
        onClick={() => editor.chain().focus().toggleBlockquote().run()}
        isActive={editor.isActive("blockquote")}
        title="Quote"
        icon={Quote}
      />
      <MenuButton
        onClick={() => editor.chain().focus().setHorizontalRule().run()}
        title="Horizontal Rule"
        icon={Minus}
      />
      <MenuButton
        onClick={addLink}
        isActive={editor.isActive("link")}
        title="Add Link"
        icon={LinkIcon}
      />
      <MenuButton onClick={addImage} title="Add Image" icon={ImageIcon} />
      <MenuButton
        onClick={addYoutube}
        title="Embed YouTube Video"
        icon={Video}
      />
      <MenuButton onClick={addIframe} title="Embed Iframe" icon={Code2} />
      <MenuButton onClick={setTextColor} title="Text Color" icon={Palette} />
      <MenuButton
        onClick={setHighlight}
        isActive={editor.isActive("highlight")}
        title="Highlight Background"
        icon={Highlighter}
      />
    </div>
  )
}
