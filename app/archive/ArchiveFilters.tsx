"use client";

import Link from "next/link";
import { useEffect, useLayoutEffect, useRef } from "react";
import { archiveCategories } from "@/lib/categories";
import styles from "./ArchiveFilters.module.css";

const filters = ["all", ...archiveCategories.map(({ id }) => id)];

export default function ArchiveFilters({ selected }: { selected: string }) {
    const bar = useRef<HTMLElement>(null);

    useEffect(() => {
        const nav = bar.current;
        if (!nav) return;

        const frame = requestAnimationFrame(() => {
            nav.dataset.motion = "true";
        });
        return () => cancelAnimationFrame(frame);
    }, []);

    useLayoutEffect(() => {
        const nav = bar.current;
        const active = nav?.querySelector<HTMLElement>('[aria-current="page"]');
        if (!nav || !active) return;

        const positionMarker = () => {
            nav.style.setProperty("--marker-x", `${active.offsetLeft}px`);
            nav.style.setProperty("--marker-width", `${active.offsetWidth}px`);
        };

        positionMarker();
        nav.dataset.ready = "true";
        const observer = new ResizeObserver(positionMarker);
        observer.observe(nav);
        observer.observe(active);
        return () => observer.disconnect();
    }, [selected]);

    return (
        <nav ref={bar} aria-label="카테고리 필터" className={`${styles.bar} mt-7`}>
            <span className={styles.marker} aria-hidden="true" />
            {filters.map((id) => (
                <Link
                    key={id}
                    href={id === "all" ? "/archive" : `/archive?category=${id}`}
                    scroll={false}
                    aria-current={selected === id ? "page" : undefined}
                    className={styles.filter}
                >
                    <span>{id}</span>
                </Link>
            ))}
        </nav>
    );
}
