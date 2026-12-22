"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { locales, localeLabels, type Locale } from "@/i18n/locales";
import styles from "./LanguageSwitcher.module.css";

export default function LanguageSwitcher() {
    const locale = useLocale();
    const t = useTranslations("nav");
    const router = useRouter();
    const [open, setOpen] = useState(false);

    const setLocale = (next: Locale) => {
        document.cookie = `locale=${next}; path=/; max-age=${60 * 60 * 24 * 365}`;
        setOpen(false);
        router.refresh();
    };

    return (
        <div className={styles.wrap}>
            <button
                className={styles.trigger}
                onClick={() => setOpen((v) => !v)}
                aria-haspopup="listbox"
                aria-expanded={open}
                aria-label={t("language")}
            >
                {locale.toUpperCase()}
            </button>
            {open && (
                <ul className={styles.menu} role="listbox">
                    {locales.map((l) => (
                        <li key={l}>
                            <button
                                className={`${styles.option} ${l === locale ? styles.active : ""}`}
                                onClick={() => setLocale(l)}
                                role="option"
                                aria-selected={l === locale}
                            >
                                {localeLabels[l]}
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}
