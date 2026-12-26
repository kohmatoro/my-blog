export function postAnchorId(slug: string) {
    return `post-${slug}`;
}

export function postDetailHref(slug: string) {
    return `/posts/${encodeURIComponent(slug)}`;
}
