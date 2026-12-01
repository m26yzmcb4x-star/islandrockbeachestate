import type { Metadata } from "next";
import Image from "next/image";
import Hero from "@/components/Hero";
import Section from "@/components/Section";
import styles from "@/styles/Home.module.css";
import Link from "next/link";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import { FACTS } from "@/lib/facts";

export const metadata: Metadata = {
    title: "The Hotel | Island Rock Golf Estate, Mozambique",
    description: `A ${FACTS.hotel.keys}-key beachfront hotel at Island Rock Golf Estate, built as thatch-roofed pavilions on the beach at the estate's southern tip in Jangamo, Mozambique. Currently in development.`,
    keywords: ["Mozambique hotel", "Jangamo hotel", "beachfront hotel Mozambique", "golf estate hotel", "Inhambane accommodation"],
    openGraph: { url: "https://islandrockestate.com/hotel" },
};

export default function HotelPage() {
    return (
        <main>
            <Hero
                headline="The Hotel"
                subheadline="On the beach, at the estate's southern tip."
                variant="small"
                ctaText="Register Interest"
                ctaLink="/contact"
            />

            {/* Development notice */}
            <div style={{ background: 'var(--color-charcoal)', color: 'white', textAlign: 'center', padding: '0.85rem 2rem', fontSize: '0.78rem', letterSpacing: '0.18em', textTransform: 'uppercase' }}>
                Concept Stage &nbsp;·&nbsp; {FACTS.hotel.keys} Keys Planned &nbsp;·&nbsp;{' '}
                <Link href="/contact" style={{ color: 'inherit', textDecoration: 'underline', textUnderlineOffset: '3px' }}>Register your interest</Link>
            </div>

            <Section background="white">
                <div className={styles.introGrid}>
                    <div className={styles.textColumn}>
                        <span className={styles.sectionTitle}>The Concept</span>
                        <h2 className={styles.heading}>Pavilions Along the Dune</h2>
                        <p className={styles.paragraph}>
                            {FACTS.hotel.position}: {FACTS.hotel.structure.toLowerCase()}. {FACTS.hotel.rating}.
                            <br /><br />
                            Each thatch-roofed pavilion opens to sea breezes, with the beach restaurant,
                            spa and padel courts drawing on the estate&apos;s coastal setting. See its
                            position on the <Link href="/masterplan" className={styles.link}>Masterplan</Link>.
                        </p>
                    </div>
                    <div className={styles.imageColumn} style={{ position: 'relative', minHeight: '400px' }}>
                        <Image
                            src="/images/hotel-village-aerial.jpg"
                            alt="Aerial view of the hotel's thatch pavilions branching along the dune above the beach"
                            fill
                            style={{ objectFit: 'cover', borderRadius: '4px' }}
                            sizes="(max-width: 768px) 100vw, 50vw"
                        />
                        <div style={{ position: 'absolute', bottom: '8px', left: '8px', background: 'rgba(0,0,0,0.55)', color: 'white', fontSize: '0.65rem', letterSpacing: '0.1em', textTransform: 'uppercase', padding: '0.25rem 0.5rem', borderRadius: '2px' }}>
                            Concept Image
                        </div>
                    </div>
                </div>
            </Section>

            <Section background="sand">
                <div className={styles.container}>
                    <h3 className={styles.heading} style={{ textAlign: 'center', marginBottom: '3rem' }}>What to Expect</h3>
                    <div className={styles.featuresGrid}>
                        <div className={styles.featureCard}>
                            <h4 className={styles.featureTitle}>{FACTS.hotel.keys} Keys, Two Phases</h4>
                            <p>{FACTS.hotel.structure}.</p>
                        </div>
                        <div className={styles.featureCard}>
                            <h4 className={styles.featureTitle}>Beach Restaurant &amp; Spa</h4>
                            <p>{FACTS.restaurant.description}, alongside {FACTS.amenities.spa.toLowerCase()} and {FACTS.amenities.padel.toLowerCase()}.</p>
                        </div>
                        <div className={styles.featureCard}>
                            <h4 className={styles.featureTitle}>Heliport &amp; Fuel Station</h4>
                            <p>{FACTS.amenities.heliport}.</p>
                        </div>
                    </div>
                    <p className={styles.paragraph} style={{ textAlign: 'center', marginTop: '2.5rem', maxWidth: '640px', marginLeft: 'auto', marginRight: 'auto' }}>
                        Rates and opening dates will be confirmed closer to launch. This page accepts
                        registrations of interest only — there is no booking yet.
                    </p>
                </div>
            </Section>

            <Section background="white">
                <div className={styles.container}>
                    <h3 className={styles.heading} style={{ textAlign: 'center', marginBottom: '0.75rem' }}>Beyond the Pavilion</h3>
                    <p className={styles.paragraph} style={{ textAlign: 'center', maxWidth: '640px', margin: '0 auto 3rem auto' }}>
                        The beach restaurant, spa and padel courts, all within a cart ride of the lobby.
                    </p>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1.5rem' }}>
                        {[
                            { src: '/images/restaurant-beachfront.jpg', alt: 'The beach restaurant, a thatch-roofed hall with pools overlooking the ocean', title: 'The Beach Restaurant' },
                            { src: '/images/spa-pool-exterior.jpg', alt: 'The spa pool deck among the dunes', title: 'The Spa' },
                            { src: '/images/padel-courts.jpg', alt: 'Padel courts beside the beach', title: 'Padel Courts' },
                        ].map((img) => (
                            <div key={img.src} style={{ position: 'relative' }}>
                                <div style={{ position: 'relative', height: '220px', borderRadius: '4px', overflow: 'hidden' }}>
                                    <Image src={img.src} alt={img.alt} fill style={{ objectFit: 'cover' }} sizes="(max-width: 768px) 100vw, 33vw" />
                                    <div style={{ position: 'absolute', bottom: '8px', left: '8px', background: 'rgba(0,0,0,0.55)', color: 'white', fontSize: '0.65rem', letterSpacing: '0.1em', textTransform: 'uppercase', padding: '0.25rem 0.5rem', borderRadius: '2px' }}>
                                        Concept Image
                                    </div>
                                </div>
                                <p style={{ textAlign: 'center', marginTop: '0.75rem', fontFamily: 'var(--font-heading)', fontSize: '1.05rem' }}>{img.title}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </Section>

            <Section background="dark">
                <div style={{ textAlign: 'center', padding: '4rem 2rem', color: 'white' }}>
                    <h2 className={styles.heading} style={{ color: 'white', marginBottom: '1.5rem' }}>Join the Priority List</h2>
                    <p className={styles.paragraph} style={{ color: 'rgba(255,255,255,0.8)', maxWidth: '600px', margin: '0 auto 2rem auto' }}>
                        Register your interest for opening announcements. No booking is available yet.
                    </p>
                    <Link href="/contact" className={styles.primaryButton}>Register Interest</Link>
                </div>
            </Section>
            <BreadcrumbJsonLd items={[{ name: 'The Hotel', href: '/hotel' }]} />
        </main>
    );
}
