export const archiveCategories = [
    { id: "music", label: "Music", legacy: "음악" },
    { id: "tech", label: "Tech", legacy: "개발" },
    { id: "life", label: "Life", legacy: "포스트" },
] as const;

export function getPostCategory(value: string) {
    return archiveCategories.find(({ id, legacy }) => id === value.toLowerCase() || legacy === value);
}
