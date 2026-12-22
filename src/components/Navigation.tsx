"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useTranslations } from "next-intl";
import styles from "./Navigation.module.css";
import { X } from "lucide-react";
import LanguageSwitcher from "./LanguageSwitcher";

export default function Navigation() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileOpen, setIsMobileOpen] = useState(false);
    const pathname = usePathname();
    const t = useTranslations("nav");

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);


    // Combined nav links for consistency.
    // Grouped into six top-level items (three with dropdowns) instead of a
    // flat list of ten, so the header reads clean rather than cluttered.
    // Ordered by owner priority: golf and investment lead, villas follow, hotel last.
    const navLinks: { nameKey: string; href: string; children?: { nameKey: string; href: string }[] }[] = [
        {
            nameKey: "golf", href: "/golf", children: [
                { nameKey: "theCourse", href: "/golf/course" },
                { nameKey: "membership", href: "/golf/membership" },
                { nameKey: "clubhouse", href: "/golf/clubhouse" },
            ]
        },
        { nameKey: "investment", href: "/investment" },
        { nameKey: "villas", href: "/villas" },
        {
            nameKey: "hotel", href: "/hotel", children: [
                { nameKey: "diningLeisure", href: "/dining" },
            ]
        },
        {
            nameKey: "estate", href: "/", children: [
                { nameKey: "masterplan", href: "/masterplan" },
                { nameKey: "location", href: "/location" },
            ]
        },
        {
            nameKey: "discover", href: "/gallery", children: [
                { nameKey: "gallery", href: "/gallery" },
                { nameKey: "lifestyle", href: "/lifestyle" },
                { nameKey: "insights", href: "/blog" },
                { nameKey: "faq", href: "/faq" },
            ]
        },
    ];

    const isLinkActive = (link: { href: string; children?: { href: string }[] }) =>
        pathname === link.href || !!link.children?.some((c) => pathname === c.href);

    return (
        <>
            <nav className={`${styles.nav} ${isScrolled ? styles.scrolled : ""}`}>
                <div className={styles.container}>
                    <Link href="/" className={styles.logo}>
                        <Image
                            src="/images/island-rock-logo.png"
                            alt="Island Rock Golf Estate"
                            width={156}
                            height={116}
                            className={styles.logoImage}
                            priority
                        />
                    </Link>

                    {/* Centered Desktop Menu */}
                    <div className={styles.desktopMenu}>
                        {navLinks.map((link) => (
                            <div key={link.href} className={styles.navItem}>
                                <Link
                                    href={link.href}
                                    className={`${styles.link} ${isLinkActive(link) ? styles.active : ''}`}
                                >
                                    {t(link.nameKey)}
                                    {link.children && <span className={styles.caret}>▾</span>}
                                </Link>
                                {link.children && (
                                    <div className={styles.dropdown}>
                                        {link.children.map((child) => (
                                            <Link key={child.href} href={child.href} className={styles.dropdownLink}>
                                                {t(child.nameKey)}
                                            </Link>
                                        ))}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>

                    {/* Right-aligned actions: language switcher + Enquire (always visible on desktop) */}
                    <div className={styles.navActions}>
                        <LanguageSwitcher />
                        <Link href="/contact" className={styles.cta}>{t("enquire")}</Link>
                    </div>

                    <button
                        className={styles.menuButton}
                        onClick={() => setIsMobileOpen(true)}
                        aria-label="Open menu"
                    >
                        {t("menu")}
                    </button>
                </div>
            </nav>

            {/* Mobile Menu */}
            <div className={`${styles.mobileMenu} ${isMobileOpen ? styles.open : ""}`}>
                <button
                    className={styles.closeButton}
                    onClick={() => setIsMobileOpen(false)}
                    aria-label="Close menu"
                >
                    <X size={32} />
                </button>

                {navLinks.map((link) => (
                    <div key={link.href} className={styles.mobileGroup}>
                        <Link
                            href={link.href}
                            className={styles.mobileLink}
                            onClick={() => setIsMobileOpen(false)}
                        >
                            {t(link.nameKey)}
                        </Link>
                        {link.children && link.children.map((child) => (
                            <Link
                                key={child.href}
                                href={child.href}
                                className={styles.mobileSubLink}
                                onClick={() => setIsMobileOpen(false)}
                            >
                                {t(child.nameKey)}
                            </Link>
                        ))}
                    </div>
                ))}
                {/* Enquire in mobile menu as well */}
                <Link
                    href="/contact"
                    className={styles.mobileLink}
                    style={{ marginTop: '1rem', textDecoration: 'underline' }}
                    onClick={() => setIsMobileOpen(false)}
                >
                    {t("enquire")}
                </Link>
                <LanguageSwitcher />
            </div>
        </>
    );
}
