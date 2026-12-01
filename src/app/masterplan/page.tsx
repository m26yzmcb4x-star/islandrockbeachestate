"use client";

import Hero from "@/components/Hero";
import Section from "@/components/Section";
import styles from "@/styles/Home.module.css";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import MasterplanMap from "@/components/MasterplanMap";
import { FACTS } from "@/lib/facts";

export default function MasterplanPage() {
    return (
        <main>
            <Hero
                headline="The Masterplan"
                subheadline="Where the course, clubhouse, hotel and villa stands sit."
                variant="small"
                ctaText="Register Interest"
                ctaLink="/contact"
            />

            <div style={{ background: 'var(--color-charcoal)', color: 'white', textAlign: 'center', padding: '0.85rem 2rem', fontSize: '0.78rem', letterSpacing: '0.18em', textTransform: 'uppercase' }}>
                Concept Stage &nbsp;·&nbsp; Built From the 15 Sept 2026 CAD Masterplan &amp; Survey &nbsp;·&nbsp;{' '}
                <a href={FACTS.terrainModelUrl} target="_blank" rel="noopener noreferrer" style={{ color: 'inherit', textDecoration: 'underline', textUnderlineOffset: '3px' }}>Open the 3D Terrain Model</a>
            </div>

            <Section background="white">
                <div className={styles.container} style={{ maxWidth: '760px', margin: '0 auto', textAlign: 'center' }}>
                    <p className={styles.paragraph}>
                        This plan is drawn directly from the estate&apos;s own CAD masterplan and survey
                        contours — real fairway, green, bunker, road and villa-stand geometry, true to
                        scale and oriented north up. Drag to pan and scroll to zoom. For the surveyed
                        terrain in 3D, with real height readings, use the{' '}
                        <a href={FACTS.terrainModelUrl} target="_blank" rel="noopener noreferrer" className={styles.link}>interactive Terrain Model</a>.
                    </p>
                </div>
            </Section>

            <Section background="sand">
                <div className={styles.container} style={{ maxWidth: '900px', margin: '0 auto' }}>
                    <MasterplanMap />
                </div>
            </Section>

            <Section background="white">
                <div className={styles.container}>
                    <h3 className={styles.heading} style={{ textAlign: 'center', marginBottom: '3rem' }}>The Estate at a Glance</h3>
                    <div className={styles.featuresGrid}>
                        <div className={styles.featureCard}>
                            <h4 className={styles.featureTitle}>{FACTS.site.lengthKm} km</h4>
                            <p>North to south, with {FACTS.site.widthKm} km east to west and about {FACTS.site.oceanFrontageKm} km of ocean frontage.</p>
                        </div>
                        <div className={styles.featureCard}>
                            <h4 className={styles.featureTitle}>{FACTS.golf.holes} Holes</h4>
                            <p>{FACTS.golf.routingSummary}</p>
                        </div>
                        <div className={styles.featureCard}>
                            <h4 className={styles.featureTitle}>{FACTS.villas.planned} Stands</h4>
                            <p>Laid out across the dunes and valley — 40 two-bedroom, 40 four-bedroom and 20 eight-bedroom.</p>
                        </div>
                    </div>
                    <p className={styles.paragraph} style={{ textAlign: 'center', marginTop: '2.5rem', maxWidth: '680px', marginLeft: 'auto', marginRight: 'auto' }}>
                        The frontal dunes reach about 50 to 60 m above the beach. The valley behind them
                        is only 3 to 8 m above the beach — a drop of more than 40 m. The clubhouse sits at
                        about {FACTS.clubhouse.elevationM} m and the hotel at about {FACTS.hotel.elevationM} m.
                    </p>
                </div>
            </Section>

            <Section background="dark">
                <div style={{ textAlign: 'center', padding: '4rem 2rem', color: 'white' }}>
                    <h2 className={styles.heading} style={{ color: 'white', marginBottom: '1.5rem' }}>Explore the Terrain in 3D</h2>
                    <p className={styles.paragraph} style={{ color: 'rgba(255,255,255,0.8)', maxWidth: '600px', margin: '0 auto 2rem auto' }}>
                        Drag to orbit, scroll to zoom, and point anywhere on the ground to read its real
                        surveyed height.
                    </p>
                    <a href={FACTS.terrainModelUrl} target="_blank" rel="noopener noreferrer" className={styles.primaryButton}>Open the Terrain Model</a>
                </div>
            </Section>
            <BreadcrumbJsonLd items={[{ name: 'Masterplan', href: '/masterplan' }]} />
        </main>
    );
}
