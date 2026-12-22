export const locales = ["en", "it", "fr", "de", "nl", "pt", "es"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

export const localeLabels: Record<Locale, string> = {
    en: "English",
    it: "Italiano",
    fr: "Français",
    de: "Deutsch",
    nl: "Nederlands",
    pt: "Português",
    es: "Español",
};

export function isLocale(value: string | undefined): value is Locale {
    return !!value && (locales as readonly string[]).includes(value);
}
