import { resolvePostImageSource } from "@/lib/markdown";
import ReactMarkdown, { defaultUrlTransform } from "react-markdown";
import remarkGfm from "remark-gfm";

export default function PostBody({ slug, content }: { slug: string; content: string }) {
    return (
        <ReactMarkdown
            remarkPlugins={[remarkGfm]}
            urlTransform={(url, key) => {
                const safeUrl = defaultUrlTransform(url);
                return key === "src" && safeUrl ? resolvePostImageSource(safeUrl, slug) : safeUrl;
            }}
            components={{
                table: ({ children }) => <div className="typeset-scroll"><table>{children}</table></div>,
            }}
        >
            {content}
        </ReactMarkdown>
    );
}
