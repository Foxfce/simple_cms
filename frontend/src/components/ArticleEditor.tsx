import { useEditor, EditorContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Image from '@tiptap/extension-image';
import { TextStyle } from '@tiptap/extension-text-style';
import Color from '@tiptap/extension-color';
import axios from 'axios';

type ArticleEditorProps = {
    onSave: (html: string) => void
}

function ArticleEditor({ onSave }: ArticleEditorProps) {
    const editor = useEditor({
        extensions: [StarterKit, Image, TextStyle, Color],
        content: '<p>Write your article here...</p>',
    });

    async function uploadLocalImage(file: any) {
        const form = new FormData();
        form.append('file', file);
        const res = await axios.post(`${import.meta.env.VITE_API_URL}/api/upload`, form, {
            headers: { 'Content-Type': 'multipart/form-data' }
        });

        return res.data.url;
    }

    if (!editor) return null;

    return (
        <div className='max-w-4xl mx-auto p-4'>
            <div className='flex flex-wrap gap-2 border-b pb-2 mb-2'>
                <button onClick={() => editor.chain().focus().toggleBold().run()} className='px-2 py-1 border rounded'>Bold</button>
                <button onClick={() => editor.chain().focus().toggleItalic().run()} className="px-2 py-1 border rounded">Italic</button>

                <button
                    onClick={() => {
                        const input = document.createElement('input')
                        input.type = 'file'
                        input.accept = 'image/*'
                        input.onchange = async () => {
                            const file = input.files?.[0]
                            if (file) {
                                const imageUrl = await uploadLocalImage(file)
                                editor.chain().focus().setImage({ src: imageUrl }).run()
                            }
                        }
                        input.click()
                    }}
                    className="px-2 py-1 border rounded"
                >Upload Image</button>

                <button onClick={() => {
                    const url = prompt('Enter image URL:')
                    if (url) editor.chain().focus().setImage({ src: url }).run()
                }} className="px-2 py-1 border rounded">Add Image</button>
                <button onClick={() => {
                    const color = prompt('Enter text color (e.g. red, #ff0000):')
                    editor.chain().focus().setColor(color ?? '').run()
                }} className="px-2 py-1 border rounded">Color</button>
                <button
                    onClick={() => onSave(editor.getHTML())}
                    className="ml-auto px-4 py-1 bg-green-500 text-white rounded"
                >
                    Save
                </button>
            </div>
            <EditorContent editor={editor} className='prose max-w-none rounded p-4 min-h-[300px]' />
        </div>
    )
}

export default ArticleEditor