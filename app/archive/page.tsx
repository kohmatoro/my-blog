import Link from "next/link";
import { archiveCategories, getPostCategory } from "@/lib/categories";
import { getAllPosts } from "@/lib/posts";
import { postDetailHref } from "@/lib/post-links";

export const metadata = { title: "아카이브 | Blog" };

export default async function Archive({
    searchParams,
}: {
    searchParams: Promise<{ category?: string }>;
}) {
    const { category } = await searchParams;
    const selected = archiveCategories.find(({ id }) => id === category);
    const posts = getAllPosts().filter((post) => !selected || getPostCategory(post.category)?.id === selected.id);
    const postsByYear = new Map<string, typeof posts>();

    for (const post of posts) {
        const year = post.date.slice(0, 4);
        const group = postsByYear.get(year);
        if (group) group.push(post);
        else postsByYear.set(year, [post]);
    }

    const filters = ["all", ...archiveCategories.map(({ id }) => id)];

    return (
        <section className="site-column pt-4 pb-16">
            <h1 className="flex items-center gap-2 text-xl font-semibold">
                <span className={selected ? "font-medium text-white/55" : undefined}>아카이브</span>
                {selected && <><span aria-hidden="true">›</span>{selected.id}</>}
            </h1>

            <nav aria-label="카테고리 필터" className="mt-7 flex flex-wrap gap-2">
                {filters.map((id) => {
                    const active = id === (selected?.id ?? "all");
                    return (
                        <Link
                            key={id}
                            href={id === "all" ? "/archive" : `/archive?category=${id}`}
                            aria-current={active ? "page" : undefined}
                            className={`rounded-full border border-white/10 px-3 py-1.5 text-xs ${active ? "bg-white text-black" : "text-white/80 hover:border-white/50"}`}
                        >
                            {id}
                        </Link>
                    );
                })}
            </nav>

            {postsByYear.size === 0 && <p className="mt-8 text-sm text-white/60">아직 게시글이 없습니다.</p>}
            {[...postsByYear].map(([year, entries]) => (
                <section key={year} className="mt-6">
                    <h2 className="flex items-start gap-1.5 text-2xl font-semibold">
                        {year}<span className="text-xs font-normal text-white/55">{entries.length}개의 글</span>
                    </h2>
                    <ul className="mt-2 divide-y divide-white/10 border-b border-white/10">
                        {entries.map((post) => (
                            <li key={post.slug}>
                                <Link href={postDetailHref(post.slug)} className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-baseline gap-3 py-3 text-sm hover:underline sm:gap-4">
                                    <time dateTime={post.date} className="text-white/50">{post.date.slice(5).replace("-", ".")}.</time>
                                    <span className="break-words font-semibold">{post.title}</span>
                                    <span className="text-xs text-white/50">{getPostCategory(post.category)?.id ?? post.category}</span>
                                </Link>
                            </li>
                        ))}
                    </ul>
                </section>
            ))}
        </section>
    );
}
