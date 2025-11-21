import { useEffect, useState } from 'react'
import DOMPurify from'dompurify';
import axios from 'axios'


type Props = {
    id: any
}

function ViewArticleDanger() {
    const [articles, setArticles] = useState<any[]>([]);

    useEffect(() => {
        const callArticle =async () =>{
            const res = await axios.get(`${import.meta.env.VITE_API_URL}/api/articles/`)
            setArticles(res.data);
        }

        callArticle();
    }, []);

    return (
        <div className="w-full h-full mt-10">
            {articles.map(a => (
                <div key={a.id} className="border-b py-2">
                    <h2 className="font-semibold">{a.title}</h2>
                    <div dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(a.content) }} className='h-full w-full justify-center'>
                    </div>
                </div>
            ))}
        </div>
    )
}

export default ViewArticleDanger