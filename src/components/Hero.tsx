"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import styles from "./Hero.module.css";

interface HeroProps {
    headline?: string;
    subheadline?: string;
    ctaText?: string;
    ctaLink?: string;
    variant?: 'full' | 'small';
    videoSrc?: string;
    images?: string[];
}

export default function Hero({
    headline = "Island Rock Golf Estate",
    subheadline = "A private golf and beachfront estate in Jangamo, Mozambique.",
    ctaText = "Enquire",
    ctaLink = "/contact",
    variant = "full",
    videoSrc,
    images,
}: HeroProps) {
    const [offset, setOffset] = useState(0);
    const [activeSlide, setActiveSlide] = useState(0);

    useEffect(() => {
        const handleScroll = () => {
            setOffset(window.scrollY);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        if (!images || images.length < 2) return;
        const id = setInterval(() => {
            setActiveSlide((i) => (i + 1) % images.length);
        }, 6000);
        return () => clearInterval(id);
    }, [images]);

    return (
        <section className={`${styles.hero} ${styles[variant]}`}>
            {videoSrc ? (
                <video
                    className={styles.videoBackground}
                    src={videoSrc}
                    autoPlay
                    muted
                    loop
                    playsInline
                    style={{ transform: `translateY(${offset * 0.5}px)` }}
                />
            ) : images && images.length ? (
                <div className={styles.carousel} style={{ transform: `translateY(${offset * 0.5}px)` }}>
                    {images.map((src, i) => (
                        <div
                            key={src}
                            className={styles.carouselSlide}
                            style={{ backgroundImage: `url('${src}')`, opacity: i === activeSlide ? 1 : 0 }}
                        />
                    ))}
                </div>
            ) : (
                <div
                    className={styles.backgroundImage}
                    style={{ transform: `translateY(${offset * 0.5}px)` }}
                />
            )}
            <div className={styles.backgroundOverlay} />
            <div className={styles.content}>
                <h1 className={styles.headline}>{headline}</h1>
                <p className={styles.subheadline}>{subheadline}</p>
                <Link href={ctaLink} className={styles.cta}>
                    {ctaText}
                </Link>
            </div>
        </section>
    );
}
