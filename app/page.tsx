import { redirect } from "next/navigation";
import PostCard from "./components/PostCard";
import { archiveCategories } from "@/lib/categories";
import { getAllPosts } from "@/lib/posts";

export default async function Home({
    searchParams,
}: {
    searchParams: Promise<{ category?: string }>;
}) {
    const { category } = await searchParams;
    const legacyFilter = archiveCategories.find(({ legacy }) => legacy === category);

    if (legacyFilter && legacyFilter.id !== "life") {
        redirect(`/archive?category=${legacyFilter.id}`);
    }

    const posts = getAllPosts();

    return (
        <section aria-label="블로그 글" className="site-column space-y-8 pt-8 pb-16">
            {posts.length === 0 ? (
                <p className="py-16 text-center text-white/60">아직 게시글이 없습니다.</p>
            ) : (
                posts.map((post) => <PostCard key={post.slug} {...post} />)
            )}
        </section>
    );
}
