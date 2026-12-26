import { getPostCategory } from "@/lib/categories";

export default function PostMeta({ date, category }: { date: string; category: string }) {
    const [year, month, day] = date.split("-");
    const displayDate = year && month && day ? `${year}년 ${Number(month)}월 ${Number(day)}일` : date;

    return (
        <div className="mt-3 flex flex-wrap items-center gap-2 text-sm text-white/50">
            <time dateTime={date}>{displayDate}</time>
            <span aria-hidden="true" className="text-white/30">|</span>
            <span>{getPostCategory(category)?.label ?? category}</span>
        </div>
    );
}
