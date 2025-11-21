import ArticleEditor from "../components/ArticleEditor";
import axios from 'axios';
import ViewArticleDanger from "./ViewArticleDanger";
import ViewArticleParse from "./ViewArticleHtmlParser";

function AdminArticlePage() {

    const handleSave = async (html: string) => {
        const title = prompt(`Article title`) || 'Untitled';
        const res = await axios.post(`${import.meta.env.VITE_API_URL}/api/articles`, {title, content: html});
        alert ('Save id: '+res.data.id);
    }

    return (
        <div className="min-h-screen bg-gray-50 p-6">
            <h1 className="text-2xl font-bold mb-4">📝 Article Admin Panel</h1>
            <ArticleEditor onSave={handleSave} />
            <ViewArticleDanger />
            <ViewArticleParse />
        </div>
    )
}

export default AdminArticlePage