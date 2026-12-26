import Link from "next/link";
import { notFound } from "next/navigation";
import PostBody from "@/app/components/PostBody";
import PostMeta from "@/app/components/PostMeta";
import { getAllPosts, getPostBySlug } from "@/lib/posts";

type PostPageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
    return getAllPosts().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PostPageProps) {
    const { slug } = await params;
    const post = getPostBySlug(slug);
    return post ? { title: `${post.title} | Blog`, description: post.description } : {};
}

export default async function PostPage({ params }: PostPageProps) {
    const { slug } = await params;
    const post = getPostBySlug(slug);

    if (!post) {
        notFound();
    }

    return (
        <div className="site-column pt-12 pb-16 sm:pt-16">
          <article className="w-full min-w-0 max-w-[720px]">
            <header>
                <div className="flex items-baseline gap-2">
                    <Link href="/" className="shrink-0 text-lg text-white/55 hover:text-white">블로그</Link>
                    <span aria-hidden="true" className="text-white/45">›</span>
                    <h1 className="min-w-0 text-2xl font-semibold leading-snug wrap-break-word sm:text-3xl">{post.title}</h1>
                </div>
                <PostMeta date={post.date} category={post.category} />
            </header>

            <div className="typeset typeset-blog mt-8">
                <PostBody slug={post.slug} content={post.content} />
            </div>
          </article>
        </div>
    );
}
