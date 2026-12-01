import type { Metadata } from "next";
import Image from "next/image";
import Hero from "@/components/Hero";
import Section from "@/components/Section";
import styles from "@/styles/Home.module.css";
import Link from "next/link";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import { FACTS } from "@/lib/facts";

export const metadata: Metadata = {
    title: "Dining & Leisure | Island Rock Golf Estate, Mozambique",
    description: `${FACTS.restaurant.description}, alongside ${FACTS.amenities.spa.toLowerCase()} and ${FACTS.amenities.padel.toLowerCase()} at Island Rock Golf Estate. Currently in development.`,
    keywords: ["beach restaurant Mozambique", "golf estate spa", "padel courts Mozambique", "Jangamo dining"],
    openGraph: { url: "https://islandrockestate.com/dining" },
};

const badge = (
    <div style={{ position: 'absolute', bottom: '8px', left: '8px', background: 'rgba(0,0,0,0.55)', color: 'white', fontSize: '0.65rem', letterSpacing: '0.1em', textTransform: 'uppercase', padding: '0.25rem 0.5rem', borderRadius: '2px' }}>
        Concept Image
    </div>
);

export default function DiningPage() {
    return (
        <main>
            <Hero
                headline="Dining &amp; Leisure"
                subheadline="The beach restaurant, spa and padel courts, a cart ride from the hotel."
                variant="small"
                ctaText="Register Interest"
                ctaLink="/contact"
            />

            <div style={{ background: 'var(--color-charcoal)', color: 'white', textAlign: 'center', padding: '0.85rem 2rem', fontSize: '0.78rem', letterSpacing: '0.18em', textTransform: 'uppercase' }}>
                Concept Stage &nbsp;·&nbsp; Part of the Hotel Precinct &nbsp;·&nbsp;{' '}
                <Link href="/hotel" style={{ color: 'inherit', textDecoration: 'underline', textUnderlineOffset: '3px' }}>Back to Hotel</Link>
            </div>

            {/* Restaurant */}
            <Section background="white">
                <div className={styles.introGrid}>
                    <div className={styles.textColumn}>
                        <span className={styles.sectionTitle}>{FACTS.restaurant.name}</span>
                        <h2 className={styles.heading}>A Thatched Hall on the Beach</h2>
                        <p className={styles.paragraph}>
                            {FACTS.restaurant.description}. Open to owners, hotel guests and visiting
                            golfers, and the first part of the estate planned to open — see the{' '}
                            <Link href="/masterplan" className={styles.link}>Masterplan</Link> for its
                            position at the estate&apos;s southern tip.
                        </p>
                    </div>
                    <div className={styles.imageColumn} style={{ position: 'relative', minHeight: '360px' }}>
                        <Image
                            src="/images/restaurant-cad-aerial.jpg"
                            alt="The beach restaurant, a thatch-roofed hall with pools overlooking the ocean"
                            fill
                            style={{ objectFit: 'cover', borderRadius: '4px' }}
                            sizes="(max-width: 768px) 100vw, 50vw"
                        />
                        {badge}
                    </div>
                </div>
            </Section>

            <Section background="sand">
                <div className={styles.introGrid}>
                    <div className={styles.imageColumn} style={{ position: 'relative', minHeight: '360px' }}>
                        <Image
                            src="/images/restaurant-cad-sea-view.jpg"
                            alt="The beach restaurant decks and pools, seen from over the sea"
                            fill
                            style={{ objectFit: 'cover', borderRadius: '4px' }}
                            sizes="(max-width: 768px) 100vw, 50vw"
                        />
                        {badge}
                    </div>
                    <div className={styles.textColumn}>
                        <span className={styles.sectionTitle}>Opening First</span>
                        <h2 className={styles.heading}>{FACTS.openingOrder[0]}</h2>
                        <p className={styles.paragraph}>
                            Two pools, an octagonal 360-degree bar, and 220 m² of decks facing straight
                            onto the beach. Reachable by cart from anywhere on the estate.
                        </p>
                    </div>
                </div>
            </Section>

            {/* Spa */}
            <Section background="white">
                <div className={styles.introGrid}>
                    <div className={styles.textColumn}>
                        <span className={styles.sectionTitle}>Wellness</span>
                        <h2 className={styles.heading}>The Spa</h2>
                        <p className={styles.paragraph}>
                            {FACTS.amenities.spa}, set among the dunes near the hotel, with its own pool
                            deck and treatment rooms opening onto the garden.
                        </p>
                    </div>
                    <div className={styles.imageColumn} style={{ position: 'relative', minHeight: '360px' }}>
                        <Image
                            src="/images/spa-pool-exterior.jpg"
                            alt="The spa pool deck among the dunes"
                            fill
                            style={{ objectFit: 'cover', borderRadius: '4px' }}
                            sizes="(max-width: 768px) 100vw, 50vw"
                        />
                        {badge}
                    </div>
                </div>
            </Section>

            <Section background="sand">
                <div className={styles.introGrid}>
                    <div className={styles.imageColumn} style={{ position: 'relative', minHeight: '360px' }}>
                        <Image
                            src="/images/spa-treatment-room.jpg"
                            alt="A spa treatment room opening onto the garden"
                            fill
                            style={{ objectFit: 'cover', borderRadius: '4px' }}
                            sizes="(max-width: 768px) 100vw, 50vw"
                        />
                        {badge}
                    </div>
                    <div className={styles.textColumn}>
                        <span className={styles.sectionTitle}>Treatment Rooms</span>
                        <h2 className={styles.heading}>Open to the Garden</h2>
                        <p className={styles.paragraph}>
                            Natural light and sea air, rather than a sealed interior — in keeping with
                            the estate&apos;s indoor-outdoor design throughout.
                        </p>
                    </div>
                </div>
            </Section>

            {/* Padel */}
            <Section background="white">
                <div className={styles.introGrid}>
                    <div className={styles.textColumn}>
                        <span className={styles.sectionTitle}>Sport</span>
                        <h2 className={styles.heading}>Padel Courts</h2>
                        <p className={styles.paragraph}>
                            {FACTS.amenities.padel}, beside the estate roads a short cart ride from the
                            hotel and clubhouse.
                        </p>
                    </div>
                    <div className={styles.imageColumn} style={{ position: 'relative', minHeight: '360px' }}>
                        <Image
                            src="/images/padel-courts.jpg"
                            alt="Padel courts beside the beach"
                            fill
                            style={{ objectFit: 'cover', borderRadius: '4px' }}
                            sizes="(max-width: 768px) 100vw, 50vw"
                        />
                        {badge}
                    </div>
                </div>
            </Section>

            <Section background="sand">
                <div className={styles.container}>
                    <h3 className={styles.heading} style={{ textAlign: 'center', marginBottom: '1.5rem' }}>Getting Around</h3>
                    <p className={styles.paragraph} style={{ textAlign: 'center', maxWidth: '640px', margin: '0 auto', opacity: 0.85 }}>
                        {FACTS.amenities.roads} link the restaurant, spa, padel courts, clubhouse and
                        hotel, with cart drop-off stops throughout.
                    </p>
                </div>
            </Section>

            <Section background="dark">
                <div style={{ textAlign: 'center', padding: '4rem 2rem', color: 'white' }}>
                    <h2 className={styles.heading} style={{ color: 'white', marginBottom: '1.5rem' }}>Register Your Interest</h2>
                    <p className={styles.paragraph} style={{ color: 'rgba(255,255,255,0.8)', maxWidth: '600px', margin: '0 auto 2rem auto' }}>
                        Get in touch to follow the restaurant, spa and padel courts as they develop.
                    </p>
                    <Link href="/contact" className={styles.primaryButton}>Register Interest</Link>
                </div>
            </Section>
            <BreadcrumbJsonLd items={[{ name: 'Hotel', href: '/hotel' }, { name: 'Dining & Leisure', href: '/dining' }]} />
        </main>
    );
}
