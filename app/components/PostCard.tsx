import { postAnchorId } from "@/lib/post-links";
import PostBody from "./PostBody";
import PostMeta from "./PostMeta";

type PostCardProps = {
    slug: string;
    title: string;
    category: string;
    date: string;
    content: string;
};

export default function PostCard({ slug, title, category, date, content }: PostCardProps) {
    return (
        <article id={postAnchorId(slug)} className="w-full min-w-0 max-w-[720px] scroll-mt-8 border-b border-white/10 pb-6">
            <h2 className="text-2xl font-semibold leading-snug text-white/95">
                {title}
            </h2>

            <PostMeta date={date} category={category} />

            <div className="typeset typeset-blog feed-content mt-4">
                <PostBody slug={slug} content={content} />
            </div>
        </article>
    );
}
