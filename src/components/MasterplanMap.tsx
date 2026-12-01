"use client";

import { useEffect, useRef, useState, useCallback } from "react";

type Pt = [number, number];
type MasterplanData = {
    bounds: { minX: number; minY: number; maxX: number; maxY: number };
    features: Record<string, Pt[][]>;
    contours: { h: number; pts: Pt[] }[];
};

const LAYER_COLORS: Record<string, { fill: string; stroke: string }> = {
    rough: { fill: "#dfe8c9", stroke: "none" },
    fairways: { fill: "#9fc98a", stroke: "none" },
    "tees and greens": { fill: "#6fae5c", stroke: "none" },
    bunker: { fill: "#ecdfb6", stroke: "#d8c48f" },
    "housing area": { fill: "rgba(255,255,255,0.55)", stroke: "#8a6b46" },
    road: { fill: "none", stroke: "#b8a98a" },
    "cart path": { fill: "none", stroke: "#c9b98f" },
};

const GOLF_LAYERS = ["rough", "fairways", "tees and greens", "bunker"];
const ROAD_LAYERS = ["road", "cart path"];

function centroid(poly: Pt[]): Pt {
    let sx = 0, sy = 0;
    for (const [x, y] of poly) { sx += x; sy += y; }
    return [sx / poly.length, sy / poly.length];
}

function polyPath(poly: Pt[], toScreen: (p: Pt) => Pt, close = true): string {
    if (poly.length < 2) return "";
    const pts = poly.map(toScreen);
    return "M" + pts.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join("L") + (close ? "Z" : "");
}

export default function MasterplanMap() {
    const [data, setData] = useState<MasterplanData | null>(null);
    const [error, setError] = useState(false);
    const [layers, setLayers] = useState({ golf: true, housing: true, roads: true, contours: true, buildings: true });
    const [view, setView] = useState({ scale: 1, tx: 0, ty: 0 });
    const dragRef = useRef<{ x: number; y: number; tx: number; ty: number } | null>(null);
    const svgRef = useRef<SVGSVGElement>(null);

    useEffect(() => {
        fetch("/data/masterplan-data.json")
            .then((r) => { if (!r.ok) throw new Error("not ok"); return r.json(); })
            .then(setData)
            .catch(() => setError(true));
    }, []);

    const W = 800;
    const H = data ? (W * (data.bounds.maxY - data.bounds.minY)) / (data.bounds.maxX - data.bounds.minX) : 1600;

    const toScreen = useCallback((p: Pt): Pt => {
        if (!data) return [0, 0];
        const { minX, minY, maxX, maxY } = data.bounds;
        const sx = ((p[0] - minX) / (maxX - minX)) * W;
        const sy = ((maxY - p[1]) / (maxY - minY)) * H; // flip Y: DXF north-up -> screen north-up
        return [sx, sy];
    }, [data, H]);

    const onWheel = (e: React.WheelEvent) => {
        e.preventDefault();
        const delta = -e.deltaY * 0.0015;
        setView((v) => ({ ...v, scale: Math.min(6, Math.max(1, v.scale * (1 + delta))) }));
    };
    const onPointerDown = (e: React.PointerEvent) => {
        (e.target as Element).setPointerCapture(e.pointerId);
        dragRef.current = { x: e.clientX, y: e.clientY, tx: view.tx, ty: view.ty };
    };
    const onPointerMove = (e: React.PointerEvent) => {
        if (!dragRef.current) return;
        const dx = e.clientX - dragRef.current.x;
        const dy = e.clientY - dragRef.current.y;
        setView((v) => ({ ...v, tx: dragRef.current!.tx + dx, ty: dragRef.current!.ty + dy }));
    };
    const onPointerUp = () => { dragRef.current = null; };
    const resetView = () => setView({ scale: 1, tx: 0, ty: 0 });

    if (error) {
        return (
            <div style={{ padding: '3rem', textAlign: 'center', opacity: 0.6, fontSize: '0.9rem' }}>
                The masterplan data couldn&apos;t be loaded. Try reloading the page.
            </div>
        );
    }
    if (!data) {
        return (
            <div style={{ padding: '3rem', textAlign: 'center', opacity: 0.6, fontSize: '0.9rem' }}>
                Loading the masterplan…
            </div>
        );
    }

    // Single combined path for all contour lines -- one DOM element, not 800+.
    const contourD = data.contours.map((c) => polyPath(c.pts, toScreen, false)).join(" ");

    // 500m scale bar in screen units
    const metersPerScreenUnit = (data.bounds.maxX - data.bounds.minX) / W;
    const scaleBarPx = 500 / metersPerScreenUnit;

    const buildings = [
        ...(data.features["clubhouse"] || []).map((p) => ({ poly: p, label: "Clubhouse" })),
        ...(data.features["hotel"] || []).map((p) => ({ poly: p, label: "Hotel" })),
    ];

    return (
        <div>
            <div style={{ display: 'flex', gap: '0.6rem', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '1.25rem' }}>
                {([
                    ["golf", "Golf"],
                    ["housing", "Villa Stands"],
                    ["buildings", "Buildings"],
                    ["roads", "Roads"],
                    ["contours", "Contours"],
                ] as const).map(([key, label]) => (
                    <button
                        key={key}
                        onClick={() => setLayers((l) => ({ ...l, [key]: !l[key] }))}
                        aria-pressed={layers[key]}
                        style={{
                            padding: '0.5rem 1rem', fontSize: '0.78rem', letterSpacing: '0.05em',
                            textTransform: 'uppercase', border: '1px solid var(--color-charcoal)',
                            background: layers[key] ? 'var(--color-charcoal)' : 'transparent',
                            color: layers[key] ? 'white' : 'var(--color-charcoal)',
                            borderRadius: '2px', cursor: 'pointer',
                        }}
                    >
                        {label}
                    </button>
                ))}
                <button
                    onClick={resetView}
                    style={{
                        padding: '0.5rem 1rem', fontSize: '0.78rem', letterSpacing: '0.05em',
                        textTransform: 'uppercase', border: '1px solid rgba(0,0,0,0.25)',
                        background: 'transparent', color: 'var(--color-charcoal)',
                        borderRadius: '2px', cursor: 'pointer',
                    }}
                >
                    Reset View
                </button>
            </div>

            <div style={{ background: 'white', borderRadius: '6px', padding: '1rem', boxShadow: '0 1px 2px rgba(0,0,0,0.06)' }}>
                <div style={{ overflow: 'hidden', borderRadius: '4px', touchAction: 'none', cursor: dragRef.current ? 'grabbing' : 'grab' }}>
                    <svg
                        ref={svgRef}
                        viewBox={`0 0 ${W} ${H}`}
                        role="img"
                        aria-label="Interactive masterplan of Island Rock Golf Estate, built from the 15 September 2026 CAD drawing: golf course, villa stands, clubhouse, hotel, roads and 5-metre survey contours, true to scale and oriented north up. Drag to pan, scroll to zoom."
                        style={{ width: '100%', height: 'auto', display: 'block', background: '#f2ecd8' }}
                        onWheel={onWheel}
                        onPointerDown={onPointerDown}
                        onPointerMove={onPointerMove}
                        onPointerUp={onPointerUp}
                        onPointerLeave={onPointerUp}
                    >
                        <g transform={`translate(${view.tx},${view.ty}) scale(${view.scale})`} transform-origin="center">
                            {/* Ocean direction hint -- not a traced coastline, just a directional wash */}
                            <defs>
                                <linearGradient id="oceanHint" x1="0" y1="0" x2="1" y2="1">
                                    <stop offset="60%" stopColor="#f2ecd8" stopOpacity="0" />
                                    <stop offset="100%" stopColor="#1d5a66" stopOpacity="0.12" />
                                </linearGradient>
                            </defs>
                            <rect x={0} y={0} width={W} height={H} fill="url(#oceanHint)" />

                            {layers.contours && (
                                <path d={contourD} fill="none" stroke="#8a6b46" strokeWidth={0.5} opacity={0.35} />
                            )}

                            {layers.golf && GOLF_LAYERS.map((layer) => (
                                <g key={layer}>
                                    {(data.features[layer] || []).map((poly, i) => (
                                        <path
                                            key={i}
                                            d={polyPath(poly, toScreen)}
                                            fill={LAYER_COLORS[layer].fill}
                                            stroke={LAYER_COLORS[layer].stroke}
                                            strokeWidth={0.6}
                                        />
                                    ))}
                                </g>
                            ))}

                            {layers.roads && ROAD_LAYERS.map((layer) => (
                                <g key={layer}>
                                    {(data.features[layer] || []).map((poly, i) => (
                                        <path
                                            key={i}
                                            d={polyPath(poly, toScreen, false)}
                                            fill="none"
                                            stroke={LAYER_COLORS[layer].stroke}
                                            strokeWidth={layer === "road" ? 1.6 : 0.8}
                                            strokeDasharray={layer === "cart path" ? "2 2" : undefined}
                                        />
                                    ))}
                                </g>
                            ))}

                            {layers.housing && (data.features["housing area"] || []).map((poly, i) => (
                                <path
                                    key={i}
                                    d={polyPath(poly, toScreen)}
                                    fill={LAYER_COLORS["housing area"].fill}
                                    stroke={LAYER_COLORS["housing area"].stroke}
                                    strokeWidth={0.7}
                                />
                            ))}

                            {layers.buildings && buildings.map((b, i) => {
                                const [cx, cy] = toScreen(centroid(b.poly));
                                return (
                                    <g key={i}>
                                        <path d={polyPath(b.poly, toScreen)} fill="#2c4a3b" stroke="#1d241c" strokeWidth={0.6} />
                                        <text x={cx} y={cy} fontSize={9} textAnchor="middle" fill="white" style={{ paintOrder: 'stroke', stroke: 'rgba(0,0,0,0.5)', strokeWidth: 2 }}>
                                            {b.label}
                                        </text>
                                    </g>
                                );
                            })}
                        </g>

                        {/* Scale bar and north arrow stay fixed, outside the pan/zoom group */}
                        <g transform={`translate(20, ${H - 30})`}>
                            <line x1={0} y1={0} x2={scaleBarPx} y2={0} stroke="#1d241c" strokeWidth={1.5} />
                            <line x1={0} y1={-4} x2={0} y2={4} stroke="#1d241c" strokeWidth={1.5} />
                            <line x1={scaleBarPx} y1={-4} x2={scaleBarPx} y2={4} stroke="#1d241c" strokeWidth={1.5} />
                            <text x={scaleBarPx / 2} y={-8} fontSize={11} textAnchor="middle" fill="#1d241c">500 m</text>
                        </g>
                        <g transform={`translate(${W - 28}, 28)`}>
                            <line x1={0} y1={10} x2={0} y2={-10} stroke="#1d241c" strokeWidth={1.5} />
                            <polygon points="0,-14 -5,-6 5,-6" fill="#1d241c" />
                            <text x={0} y={24} fontSize={10} textAnchor="middle" fill="#1d241c">N</text>
                        </g>
                    </svg>
                </div>
            </div>
            <p style={{ textAlign: 'center', marginTop: '1rem', fontSize: '0.78rem', opacity: 0.6, maxWidth: '640px', marginLeft: 'auto', marginRight: 'auto' }}>
                Drag to pan, scroll to zoom. Built directly from the 15 September 2026 CAD masterplan —
                the fairways, greens, bunkers, roads, villa stands, building footprints and 5 m survey
                contours shown here are all real survey geometry, true to scale. The ocean lies toward
                the lower-right (east / south-east) — its exact coastline isn&apos;t traced here.
            </p>
        </div>
    );
}
