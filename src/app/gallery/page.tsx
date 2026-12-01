"use client";

import Link from "next/link";
import Image from "next/image";
import Hero from "@/components/Hero";
import Section from "@/components/Section";
import styles from "@/styles/Home.module.css";

type GalleryImage = {
    src: string;
    alt: string;
    badge?: "Artist Impression" | "Representative Image" | "Concept Image";
};

type GalleryCategory = {
    id: string;
    heading: string;
    note?: string;
    images: GalleryImage[];
};

const categories: GalleryCategory[] = [
    {
        id: "estate",
        heading: "The Estate",
        note: "Concept renders of Island Rock, in the estate's confirmed high-thatch style. Nothing is built yet.",
        images: [
            { src: '/images/estate-aerial-wide.jpg', alt: 'Aerial view of the estate, golf course, villas and coastline', badge: 'Concept Image' },
            { src: '/images/estate-aerial-close.jpg', alt: 'Closer aerial view of the estate and golf course', badge: 'Concept Image' },
            { src: '/images/estate-walking-path.jpg', alt: 'A path through the estate toward the golf course and ocean', badge: 'Concept Image' },
        ],
    },
    {
        id: "course",
        heading: "The Course",
        note: "Concept renders of Island Rock's own course, in the estate's confirmed high-thatch style, alongside representative photography of coastal golf elsewhere for settings not yet rendered.",
        images: [
            { src: '/images/golf-tee-shot.jpg', alt: 'A tee shot on the dune-top fairway, with the clubhouse and ocean beyond', badge: 'Concept Image' },
            { src: '/images/golf-hole3-cad.jpg', alt: 'Hole 3, rendered from the exact surveyed dune and valley terrain', badge: 'Concept Image' },
            { src: '/images/golf-hole-coastal.jpg', alt: 'A coastal golf hole with ocean view', badge: 'Representative Image' },
        ],
    },
    {
        id: "clubhouse",
        heading: "The Clubhouse",
        note: "Concept renders of Island Rock's clubhouse, in the estate's confirmed high-thatch style.",
        images: [
            { src: '/images/clubhouse-estate-aerial.jpg', alt: 'Aerial view of the thatch-roofed clubhouse beside the fairway, villas and beach', badge: 'Concept Image' },
            { src: '/images/clubhouse-lounge.jpg', alt: 'The clubhouse lounge, pro shop and bar', badge: 'Concept Image' },
            { src: '/images/pro-shop.jpg', alt: 'The golf pro shop', badge: 'Concept Image' },
        ],
    },
    {
        id: "hotel",
        heading: "The Hotel",
        note: "Concept renders of Island Rock's hotel, in the estate's confirmed high-thatch style.",
        images: [
            { src: '/images/hotel-village-aerial.jpg', alt: "Aerial view of the hotel's thatch pavilions branching along the dune above the beach", badge: 'Concept Image' },
            { src: '/images/hotel-lobby.jpg', alt: 'The hotel lobby and pool deck', badge: 'Concept Image' },
            { src: '/images/suite-bedroom-1.jpg', alt: 'A hotel suite opening onto the ocean view', badge: 'Concept Image' },
            { src: '/images/suite-bedroom-2.jpg', alt: 'A hotel room with an ocean-view balcony', badge: 'Concept Image' },
        ],
    },
    {
        id: "dining",
        heading: "Dining",
        note: "Concept renders of the beach restaurant, in the estate's confirmed high-thatch style, alongside representative photography of seaside dining elsewhere.",
        images: [
            { src: '/images/restaurant-cad-aerial.jpg', alt: 'The beach restaurant, a thatch-roofed hall with pools overlooking the ocean', badge: 'Concept Image' },
            { src: '/images/restaurant-cad-sea-view.jpg', alt: 'The beach restaurant decks and pools, seen from over the sea', badge: 'Concept Image' },
            { src: '/images/restaurant-pools-deck.jpg', alt: 'The beach restaurant deck and pools at sunset', badge: 'Concept Image' },
            { src: '/images/restaurant-terrace-real.jpg', alt: 'A table set for dining on a seaside terrace', badge: 'Representative Image' },
        ],
    },
    {
        id: "spa",
        heading: "The Spa",
        note: "Concept renders of the estate's spa, in the estate's confirmed high-thatch style.",
        images: [
            { src: '/images/spa-pool-exterior.jpg', alt: 'The spa pool deck among the dunes', badge: 'Concept Image' },
            { src: '/images/spa-treatment-room.jpg', alt: 'A spa treatment room opening onto the garden', badge: 'Concept Image' },
        ],
    },
    {
        id: "padel",
        heading: "Padel",
        note: "Concept render of the estate's padel courts, in the estate's confirmed high-thatch style.",
        images: [
            { src: '/images/padel-courts.jpg', alt: 'Padel courts beside the beach', badge: 'Concept Image' },
        ],
    },
    {
        id: "villas",
        heading: "The Villas",
        note: "Concept renders of Island Rock's villas, in the estate's confirmed high-thatch style. A few indicative images are marked separately below.",
        images: [
            { src: '/images/villa-2bed-photoreal.jpg', alt: 'A 2-bedroom villa, in the estate\'s high-thatch style', badge: 'Concept Image' },
            { src: '/images/villa-4bed-photoreal.jpg', alt: 'A 4-bedroom villa, in the estate\'s high-thatch style', badge: 'Concept Image' },
            { src: '/images/villa-8bed-photoreal.jpg', alt: 'An 8-bedroom villa, in the estate\'s high-thatch style', badge: 'Concept Image' },
            { src: '/images/villa-golden-hour.jpg', alt: 'A high-thatch villa exterior with pool at golden hour', badge: 'Concept Image' },
            { src: '/images/villa-arrival-1.jpg', alt: 'A high-thatch villa arrival court', badge: 'Concept Image' },
            { src: '/images/villa-arrival-2.jpg', alt: 'A high-thatch villa arrival court with vehicle', badge: 'Concept Image' },
            { src: '/images/villa-plunge-pool.jpg', alt: 'A villa with private plunge pool', badge: 'Concept Image' },
            { src: '/images/villa-aerial-topdown.jpg', alt: 'Top-down aerial of the villa design and layout', badge: 'Artist Impression' },
            { src: '/images/beach-deck-view.jpg', alt: 'View from the deck towards the Indian Ocean', badge: 'Artist Impression' },
            { src: '/images/interior-sunbeams.jpg', alt: 'Natural light streaming into villa interior', badge: 'Artist Impression' },
            { src: '/images/beach-hammock.jpg', alt: 'Hammock on a secluded beach under palms' },
        ],
    },
    {
        id: "coastline",
        heading: "The Coastline",
        images: [
            { src: '/images/hero-reef.jpg', alt: 'Reef-protected bay with turquoise waters' },
            { src: '/images/coastline.jpg', alt: 'Pristine Jangamo coastline from above' },
            { src: '/images/aerial-reef.jpg', alt: 'Aerial view of the coral reef system' },
            { src: '/images/tropical-beach.jpg', alt: 'Tropical beach with white sand and clear water' },
            { src: '/images/sunset-dunes.jpg', alt: 'Golden sunset over the coastal dunes' },
            { src: '/images/turtle-hatchling.jpg', alt: 'Baby turtle hatchling on the beach' },
            { src: '/images/reef-detail.jpg', alt: 'Crystal clear reef waters ideal for snorkeling' },
            { src: '/images/shipwreck.jpg', alt: 'Historic shipwreck near Island Rock' },
            { src: '/images/palm-tree-1.jpg', alt: 'Palm trees along the Mozambican coast' },
        ],
    },
];

function GalleryGrid({ images }: { images: GalleryImage[] }) {
    return (
        <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
            gap: '1.5rem',
        }}>
            {images.map((img, i) => (
                <div key={i} style={{ position: 'relative' }}>
                    <div style={{
                        height: '280px',
                        position: 'relative',
                        overflow: 'hidden',
                        borderRadius: '2px',
                    }}>
                        <Image
                            src={img.src}
                            alt={img.alt}
                            fill
                            style={{ objectFit: 'cover', transition: 'transform 0.5s ease' }}
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                            onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                            onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
                        />
                    </div>
                    {img.badge && (
                        <div style={{
                            position: 'absolute',
                            bottom: '8px',
                            left: '8px',
                            background: 'rgba(0,0,0,0.55)',
                            color: 'white',
                            fontSize: '0.65rem',
                            letterSpacing: '0.1em',
                            textTransform: 'uppercase',
                            padding: '0.25rem 0.5rem',
                            borderRadius: '2px',
                        }}>
                            {img.badge}
                        </div>
                    )}
                </div>
            ))}
        </div>
    );
}

export default function GalleryPage() {
    return (
        <main>
            <Hero
                headline="Gallery"
                subheadline="A visual journey through Island Rock and its surroundings."
                variant="small"
                ctaText="Enquire"
                ctaLink="/contact"
            />

            {/* Video / Drone Section */}
            <Section background="stone">
                <div style={{ textAlign: 'center' }}>
                    <span className={styles.sectionTitle} style={{ display: 'block', marginBottom: '0.5rem' }}>Drone Footage</span>
                    <h3 className={styles.heading} style={{ marginBottom: '1rem' }}>See It From Above</h3>
                    <p className={styles.paragraph} style={{ maxWidth: '560px', margin: '0 auto 2.5rem auto' }}>
                        Drone footage of the estate, reef, and coastline coming soon.
                        In the meantime, get in touch to arrange a site visit.
                    </p>
                    {/* Replace the div below with a YouTube/Vimeo embed when footage is available:
                        <iframe src="https://www.youtube.com/embed/YOUR_VIDEO_ID" ... />
                    */}
                    <div style={{
                        width: '100%',
                        maxWidth: '800px',
                        margin: '0 auto',
                        aspectRatio: '16 / 9',
                        background: 'rgba(0,0,0,0.08)',
                        borderRadius: '4px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        border: '1px dashed rgba(0,0,0,0.15)',
                    }}>
                        <div style={{ textAlign: 'center', opacity: 0.5 }}>
                            <p style={{ fontFamily: 'var(--font-heading)', fontSize: '1rem', marginBottom: '0.25rem' }}>Drone footage coming soon</p>
                            <p style={{ fontSize: '0.8rem' }}>Contact us to arrange a site visit</p>
                        </div>
                    </div>
                </div>
            </Section>

            {/* Categorised gallery */}
            {categories.map((cat) => (
                <Section key={cat.id} background="white">
                    <div>
                        <h3 className={styles.heading} style={{ marginBottom: '0.5rem' }}>{cat.heading}</h3>
                        {cat.note && (
                            <p style={{ fontSize: '0.8rem', opacity: 0.55, marginBottom: '1.5rem', fontStyle: 'italic' }}>
                                {cat.note}
                            </p>
                        )}
                        <div style={{ marginTop: cat.note ? 0 : '1.5rem' }}>
                            <GalleryGrid images={cat.images} />
                        </div>
                    </div>
                </Section>
            ))}

            <Section background="dark">
                <div style={{ textAlign: 'center', padding: '4rem 2rem', color: 'white' }}>
                    <h2 className={styles.heading} style={{ color: 'white', marginBottom: '1.5rem' }}>Like What You See?</h2>
                    <p className={styles.paragraph} style={{ color: 'rgba(255,255,255,0.8)', maxWidth: '600px', margin: '0 auto 2rem auto' }}>
                        These images only capture a fraction of the beauty. Get in touch to learn more or arrange a visit.
                    </p>
                    <Link href="/contact" className={styles.primaryButton}>Enquire Now</Link>
                </div>
            </Section>
        </main>
    );
}
