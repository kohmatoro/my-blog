"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Header() {
    const pathname = usePathname();
    const archiveActive = pathname === "/archive";

    return (
        <header>
            <nav aria-label="주요 메뉴" className="site-column flex min-h-14 items-center gap-6 text-sm">
                <Link href="/" aria-current={pathname === "/" ? "page" : undefined}
                    className={archiveActive ? "text-white/55 hover:text-white" : "text-white"}>
                    블로그
                </Link>
                <Link href="/archive" aria-current={archiveActive ? "page" : undefined}
                    className={archiveActive ? "text-white" : "text-white/55 hover:text-white"}>
                    아카이브
                </Link>
            </nav>
        </header>
    );
}
