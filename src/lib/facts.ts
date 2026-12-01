// Single source of truth for Island Rock Golf Estate project facts.
//
// Generations of source data, newest wins where they disagree:
//  - 30 Nov 2026 Investment Memorandum (Claude Doc, owner-authored) -- the
//    most current and most complete source. Supersedes unit count/mix,
//    hotel structure, amenities, pricing and government-support details
//    below. NOTE: this is primarily a private financial document (investor
//    equity splits, IRR, bank debt, building costs) -- only the public-
//    facing facts (scale, unit types, prices, amenities, government
//    support) have been pulled into this file. Investor economics stay
//    out of public copy entirely.
//  - 9 Nov 2026 owner answers (see docs/golf-website-prd.md)
//  - 15 Sept 2026 masterplan (Model 4, AutoCAD) + 14 Sept 2026 survey contours,
//    verified in the 10 Nov 2026 improvement PRD (see docs/golf-website-improvement-prd.md)
//    and the "Island Rock Terrain Model" reference (terrainModelUrl below).
//
// CONFIRMED 1 Dec 2026: every building on the estate is high thatch. No
// flat-roof/stone direction -- a separate render set showing flat roofs
// exists but must not be used anywhere on the site.
//
// A fact with no confirmed value is left undefined here and must not be
// rendered as a specific claim (operator name, course par, "championship",
// "signature course", etc). These need the course designer's or hotel
// operator's own written confirmation before they're used anywhere --
// the owner's own memo isn't that confirmation.

export const FACTS = {
    name: "Island Rock Golf Estate",
    location: "Jangamo District, Inhambane Province, Mozambique",
    sizeHectares: 400, // per the 30 Nov memo, measured from the masterplan outline; still to be confirmed against the land survey (was ~375-390 from the survey-based estimate)
    stage: "Conceptualised — nothing built yet",

    site: {
        lengthKm: 3.65, // north to south
        widthKm: 1.78, // east to west
        oceanFrontageKm: 4, // "about 4 km of beach" per the 30 Nov memo (was 3.4)
        oceanDirection: "east and south-east",
        reef: "A reef a few hundred metres offshore forms a sheltered lagoon",
    },

    villas: {
        planned: 100,
        architecture: "High thatch roofs throughout", // confirmed by the owner, 1 Dec 2026 -- every building on the estate is thatch
        types: [
            { bedrooms: 2, areaM2: 220, priceUSD: 605_000, count: 40 },
            { bedrooms: 4, areaM2: 355, priceUSD: 905_000, count: 40 },
            { bedrooms: 8, areaM2: 550, priceUSD: 1_490_000, count: 20 },
        ],
        // Each unit: pool, solar and battery, on a shared sewage plant.
        // Prices are the owner's recommended go-to-market prices (30 Nov memo);
        // exclude the interior package. Do not publish building cost, margin,
        // or any investor-return figures -- those are private financial detail.
        standNote: "The drawn plots are still being reallocated to match this mix exactly (99 plots drawn vs. 100 units planned) -- treat unit count and types as the target, not yet a one-to-one plot match.",
    },

    golf: {
        holes: 18,
        routingComplete: true, // full 18-hole routing dated 15 Sept 2026 exists
        // par, "championship", "signature course": withheld until the course
        // designer (MWG) confirms them in writing.
        notableHoles: {
            hole1: "runs along the dune top, about 37 to 41 m above the beach, ocean visible from the tee",
            hole2: "climbs the dune to about 53 m, ocean visible from the tee",
            hole3: "a par 3 that falls from the dune into the valley, dropping about 35 m, to a green at about 5 m",
        },
        routingSummary: "Holes 1 to 9 play north from the clubhouse to the halfway house. Holes 10 to 18 return south, finishing beside the driving range.",
        irrigation: "Borehole water, solar-pumped",
    },

    clubhouse: {
        position: "At the southern end of the course, beside the first tee",
        elevationM: 35,
        hasHalfwayHouse: true, // separate building at the northern turn
        areaM2: "1,000 m² allowance (pro shop, locker rooms, cart store); the current drawing shows a 432 m² footprint, with final plans still to come",
    },

    hotel: {
        keys: 96,
        structure: "48 two-key pavilions, branching along the dune slope, built in two phases of 48 keys each",
        rating: "5-star, run by a hotel operator", // operator not yet named -- never name one
        position: "On the beach at the estate's southern tip",
        elevationM: 20,
        rentalPool: "Owners may place their unit in a rental pool run through the hotel operator, for a monthly levy. This is optional, and the levy and any rental income are not public figures -- never state specific amounts or yields.",
    },

    restaurant: {
        name: "The beach restaurant",
        areaM2: 682,
        description: "A 682 m² covered hall with an octagonal 360-degree bar, 220 m² of decks, and two 130 m² pools",
    },

    amenities: {
        spa: "A 900 m² spa",
        padel: "Two padel courts",
        heliport: "A helipad with a 6-seat helicopter for airport transfers, and a fuel station selling road and jet fuel",
        roads: "8.2 km of estate roads and 1.3 km of cart lanes with drop-off stops, lit by 184 ambient lanterns",
    },

    openingOrder: [
        "Restaurant and beach bar",
        "Golf course",
        "Hotel and villas, in phases",
    ],
    // Exact position of the restaurant and beach bar is drawn (NCG floor plan)
    // but not yet placed on the public masterplan page.

    government: {
        zoneDecree: "Mozambique's Special Zone for Golf Tourism, approved October 2026 under Decree 56/2026, covering Vilankulo, Inhassoro, Massinga, Jangamo, Zavala and Govuro",
        ministerLetter: "A Carta Abonatória (letter of support) from the Minister of Economy, dated 27 November 2026, valid 12 months -- an endorsement, not a grant of land rights, tax relief or permits",
        // The President laid the foundation stone for the zone's FIRST course
        // at Chigamane, near Vilankulo, on 7 Nov 2026 -- that is a different,
        // unrelated project. Never imply Island Rock was first or already underway.
    },

    flights: {
        nonStopFrom: ["Maputo", "Vilankulo"],
        carrier: "LAM",
        // No direct non-stop service from Johannesburg -- connect via Maputo.
    },

    golfZoneSource: "https://clubofmozambique.com/news/mozambique-chigamane-golf-project-breaks-ground-as-inhambane-swings-onto-the-global-golf-tourism-stage/",

    terrainModelUrl: "https://claude.ai/artifact/T3Hp9A9XmGft3Jwqb3Szwc",

    positioningLine: "A 400-hectare golf estate on Mozambique's Indian Ocean coast.",
} as const;

export function formatUSD(amount: number): string {
    return `USD ${amount.toLocaleString("en-US")}`;
}
