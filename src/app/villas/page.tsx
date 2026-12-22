import type { Metadata } from "next";
import Image from "next/image";
import Hero from "@/components/Hero";
import Section from "@/components/Section";
import styles from "@/styles/Home.module.css";
import Link from "next/link";
import { getPageContent } from "@/lib/cms";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import { FACTS, formatUSD } from "@/lib/facts";

export const metadata: Metadata = {
    title: "The Villas | Island Rock Golf Estate, Mozambique",
    description: `${FACTS.villas.planned} high-thatch villas planned at Island Rock Golf Estate — 2, 4 and 8-bedroom units from ${formatUSD(FACTS.villas.types[0].priceUSD)}, across beach and golf-course positions.`,
    keywords: ["Mozambique golf villas", "beachfront villas", "Jangamo villas", "luxury villa design", "coastal architecture"],
    openGraph: { url: "https://islandrockestate.com/villas" },
};

export default async function VillasPage() {
    const data = await getPageContent("villas");

    if (!data) {
        return <div>Content not found</div>;
    }

    return (
        <main>
            <Hero
                headline={data.headline}
                subheadline={data.subheadline}
                variant="small"
                ctaText="Enquire About Availability"
                ctaLink="/contact"
            />

            {/* Status strip */}
            <div style={{
                background: 'var(--color-charcoal)',
                color: 'white',
                textAlign: 'center',
                padding: '0.85rem 2rem',
                fontSize: '0.78rem',
                letterSpacing: '0.18em',
                textTransform: 'uppercase',
            }}>
                Concept Stage &nbsp;·&nbsp; <strong>{FACTS.villas.planned} Villas Planned</strong>
            </div>

            {/* Design Intro */}
            <Section background="white">
                <div className={styles.introGrid}>
                    <div className={styles.imageColumn} style={{ position: 'relative', minHeight: '400px' }}>
                        <Image
                            src={data.intro_image}
                            alt="A high-thatch villa exterior with pool, representative of the confirmed architectural direction"
                            fill
                            style={{ objectFit: 'cover' }}
                            sizes="(max-width: 768px) 100vw, 50vw"
                        />
                        <div style={{ position: 'absolute', bottom: '8px', left: '8px', background: 'rgba(0,0,0,0.55)', color: 'white', fontSize: '0.65rem', letterSpacing: '0.1em', textTransform: 'uppercase', padding: '0.25rem 0.5rem', borderRadius: '2px' }}>
                            Concept Image
                        </div>
                    </div>
                    <div className={styles.textColumn}>
                        <span className={styles.sectionTitle}>Design Philosophy</span>
                        <h2 className={styles.heading}>{data.intro_title}</h2>
                        <p className={styles.paragraph}>{data.intro_text}</p>
                    </div>
                </div>
            </Section>

            {/* Villa Types */}
            <Section background="sand">
                <div>
                    <span className={styles.sectionTitle} style={{ display: 'block', textAlign: 'center', marginBottom: '0.75rem' }}>Tailored to You</span>
                    <h2 className={styles.heading} style={{ textAlign: 'center', marginBottom: '1rem' }}>{FACTS.villas.planned} Villas, Three Configurations</h2>
                    <p className={styles.paragraph} style={{ textAlign: 'center', maxWidth: '640px', margin: '0 auto 2.5rem auto' }}>
                        Laid out across the dunes and valley, in a mix of beachfront and golf-course
                        positions, all in the estate&apos;s signature high-thatch style. Each villa comes
                        with a pool, solar and battery, on a shared sewage plant.
                    </p>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', maxWidth: '900px', margin: '0 auto 2.5rem auto' }}>
                        {FACTS.villas.types.map((t) => (
                            <div key={t.bedrooms} style={{ background: 'white', borderRadius: '4px', overflow: 'hidden', textAlign: 'center' }}>
                                <div style={{ position: 'relative', height: '160px' }}>
                                    <Image
                                        src={`/images/villa-${t.bedrooms}bed-photoreal.jpg`}
                                        alt={`A ${t.bedrooms}-bedroom villa, in the estate's high-thatch style`}
                                        fill
                                        style={{ objectFit: 'cover' }}
                                        sizes="(max-width: 768px) 100vw, 300px"
                                    />
                                    <div style={{ position: 'absolute', bottom: '6px', left: '6px', background: 'rgba(0,0,0,0.55)', color: 'white', fontSize: '0.6rem', letterSpacing: '0.1em', textTransform: 'uppercase', padding: '0.2rem 0.4rem', borderRadius: '2px' }}>
                                        Concept Image
                                    </div>
                                </div>
                                <div style={{ padding: '1.5rem 1.5rem 2rem 1.5rem' }}>
                                    <p style={{ fontFamily: 'var(--font-heading)', fontSize: '1.3rem', marginBottom: '0.4rem' }}>{t.bedrooms}-Bedroom</p>
                                    <p style={{ fontSize: '0.85rem', opacity: 0.7, marginBottom: '1rem' }}>{t.areaM2} m² · {t.count} villas</p>
                                    <p style={{ fontFamily: 'var(--font-heading)', fontSize: '1.4rem' }}>From {formatUSD(t.priceUSD)}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                    <p style={{ textAlign: 'center', fontSize: '0.78rem', opacity: 0.6, marginBottom: '2rem', maxWidth: '640px', marginLeft: 'auto', marginRight: 'auto' }}>
                        Recommended prices, plus the interior package. {FACTS.villas.standNote}
                    </p>
                    <div style={{ textAlign: 'center' }}>
                        <Link href="/contact" className={styles.primaryButton} style={{ display: 'inline-block' }}>
                            Register Villa Interest
                        </Link>
                    </div>
                </div>
            </Section>

            {/* Floor Plans */}
            <Section background="white">
                <div className={styles.container}>
                    <span className={styles.sectionTitle} style={{ display: 'block', textAlign: 'center', marginBottom: '0.75rem' }}>From the Architect</span>
                    <h2 className={styles.heading} style={{ textAlign: 'center', marginBottom: '2.5rem' }}>The Floor Plans</h2>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                        {FACTS.villas.types.map((t) => (
                            <div key={t.bedrooms}>
                                <div style={{ position: 'relative', aspectRatio: '4 / 3', border: '1px solid rgba(0,0,0,0.1)', borderRadius: '4px', overflow: 'hidden', background: 'white' }}>
                                    <Image
                                        src={`/images/floorplan-${t.bedrooms}bed.jpg`}
                                        alt={`Architect's plan for the ${t.bedrooms}-bedroom villa, ${t.areaM2} m²`}
                                        fill
                                        style={{ objectFit: 'contain' }}
                                        sizes="(max-width: 768px) 100vw, 33vw"
                                    />
                                </div>
                                <p style={{ textAlign: 'center', marginTop: '0.75rem', fontFamily: 'var(--font-heading)', fontSize: '1.1rem' }}>
                                    {t.bedrooms}-Bedroom &middot; {t.areaM2} m²
                                </p>
                            </div>
                        ))}
                    </div>
                    <p style={{ textAlign: 'center', fontSize: '0.78rem', opacity: 0.6, marginTop: '2rem', maxWidth: '640px', marginLeft: 'auto', marginRight: 'auto' }}>
                        From the architect&apos;s A2 drawings. {FACTS.villas.standNote}
                    </p>
                </div>
            </Section>

            {/* Design Zoning */}
            <Section background="white">
                <div className={styles.container} style={{ maxWidth: '760px', margin: '0 auto', textAlign: 'center' }}>
                    <span className={styles.sectionTitle}>Design Thinking</span>
                    <h2 className={styles.heading} style={{ marginTop: '0.5rem', marginBottom: '1.5rem' }}>Oriented to the Ocean</h2>
                    <p className={styles.paragraph} style={{ marginBottom: '2.5rem' }}>
                        The ocean lies east and south-east of the estate, and stands are laid out to make
                        the most of that outlook. The intent: bedrooms and living space toward the ocean
                        side, service functions (kitchen, laundry, staff, parking, entrance) toward the
                        landward side, with living zones in between opening onto a deck, pool and garden.
                    </p>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '0', border: '1px solid rgba(0,0,0,0.1)', borderRadius: '6px', overflow: 'hidden', textAlign: 'center', fontSize: '0.8rem' }}>
                        {[
                            { zone: '◀ Landward', label: 'Service', sub: 'Kitchen · Staff · Parking · Entrance', bg: '#f0ece4' },
                            { zone: '', label: 'Wet Rooms', sub: 'Bathrooms · Ensuites', bg: '#e4eeee' },
                            { zone: '', label: 'Living', sub: 'Open-plan living · Dining', bg: '#faf6ee', bold: true },
                            { zone: '', label: 'Bedrooms', sub: 'Ocean-facing where possible', bg: '#eaf0ea' },
                            { zone: 'Ocean (E/SE) ▶', label: 'Deck · Pool · Garden', sub: 'Indian Ocean', bg: '#ddf0f7' },
                        ].map((z, i) => (
                            <div key={i} style={{ padding: '1.2rem 0.5rem', background: z.bg }}>
                                {z.zone && <div style={{ fontSize: '0.7rem', color: '#aaa', letterSpacing: '0.1em', marginBottom: '0.3rem', textTransform: 'uppercase' }}>{z.zone}</div>}
                                <div style={{ fontWeight: z.bold ? 700 : 600, color: '#333', marginBottom: '0.3rem' }}>{z.label}</div>
                                <div style={{ color: '#888', fontSize: '0.75rem', lineHeight: 1.4 }}>{z.sub}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </Section>

            {/* Common features */}
            <Section background="white">
                <div className={styles.container}>
                    <h3 className={styles.heading} style={{ textAlign: 'center', marginBottom: '3rem' }}>All Villas Include</h3>
                    <div className={styles.featuresGrid}>
                        {[
                            { title: 'High Thatch Roofs', desc: 'Natural materials and finishes selected for longevity in a coastal climate.' },
                            { title: 'Indoor-Outdoor Flow', desc: 'Large sliding glass doors dissolve the line between living spaces and the deck.' },
                            { title: 'Off-Grid Ready', desc: 'Solar and battery provision, borehole water, and robust build spec for the environment.' },
                            { title: 'Tailored Layouts', desc: 'Bedroom count and layout tailored to each buyer\'s needs, independent of the hotel.' },
                        ].map((f) => (
                            <div key={f.title} className={styles.featureCard}>
                                <h4 className={styles.featureTitle}>{f.title}</h4>
                                <p className={styles.cardDescription}>{f.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </Section>

            {/* CTA */}
            <Section background="dark">
                <div style={{ textAlign: 'center', padding: '4rem 2rem', color: 'white' }}>
                    <h2 className={styles.heading} style={{ color: 'white', marginBottom: '1rem' }}>
                        {FACTS.villas.planned} villas planned across the estate.
                    </h2>
                    <p className={styles.paragraph} style={{ color: 'rgba(255,255,255,0.75)', maxWidth: '560px', margin: '0 auto 2rem auto' }}>
                        Register to receive villa updates as plans, specifications and pricing are confirmed.
                    </p>
                    <Link href="/contact" className={styles.primaryButton}>Enquire Now</Link>
                </div>
            </Section>

            <BreadcrumbJsonLd items={[{ name: 'The Villas', href: '/villas' }]} />
        </main>
    );
}
