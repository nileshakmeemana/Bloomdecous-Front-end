'use client';
import { useRouter } from "next/navigation";
import { ArrowRightIcon } from "lucide-react";

// ---------------------------------------------------------------------------
// Decorative flowers
// Defined OUTSIDE the component so the array is stable (no re-creation on
// every render) and generated with a seeded PRNG so the server and the
// browser produce exactly the same layout -> no hydration mismatch.
// ---------------------------------------------------------------------------

const SVG_ASSETS = [
    '/assets/Asset 1.svg',
    '/assets/Asset 2.svg',
    '/assets/Asset 3.svg',
    '/assets/Asset 4.svg',
];

const TOTAL_FLOWERS = 50;   // shown on desktop (lg and up)
const MOBILE_FLOWERS = 15;  // shown below lg (1024px)
const SEED = 20240613;      // change this number to get a different layout

// Small seeded random generator: same seed -> same sequence on server and client
function mulberry32(seed) {
    return () => {
        seed = (seed + 0x6d2b79f5) | 0;
        let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}

const DECORATIONS = (() => {
    const rand = mulberry32(SEED);
    return Array.from({ length: TOTAL_FLOWERS }, (_, i) => ({
        key: `flower-${i}`,
        src: SVG_ASSETS[Math.floor(rand() * SVG_ASSETS.length)],
        rotation: Math.floor(rand() * 61) - 30,           // -30deg to +30deg
        top: (rand() * 100).toFixed(2),                   // 0% to 100%
        left: (rand() * 100).toFixed(2),                  // 0% to 100%
        scale: (0.6 + rand() * 1.2).toFixed(2),           // 0.6x to 1.8x
        duration: (30 + rand() * 30).toFixed(2),          // 30s to 60s spin
        mobileHidden: i >= MOBILE_FLOWERS,                // hide extras below lg via CSS
    }));
})();

export default function HeroSection() {
    const router = useRouter();

    return (
        <section className="flex flex-col items-center justify-center relative h-150 overflow-hidden w-full">
            <style jsx global>{`
                @keyframes flower-spin {
                    from { transform: rotate(0deg); }
                    to { transform: rotate(360deg); }
                }
                @media (prefers-reduced-motion: reduce) {
                    .flower-spin { animation: none !important; }
                }
            `}</style>
            <svg className="absolute inset-0 -z-10 w-full" width="100%" height="1080" viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice" fill="none" xmlns="http://www.w3.org/2000/svg">
                <g filter="url(#a)">
                    <ellipse cx="271.282" cy="200.379" rx="271.282" ry="200.379" fill="#FBFFE1" />
                </g>
                <g filter="url(#b)">
                    <ellipse cx="993.487" cy="451.53" rx="359.487" ry="265.53" fill="url(#c)" fillOpacity=".1" />
                </g>
                <defs>
                    <filter id="a" x="-300" y="-300" width="1142.56" height="1000.76" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                        <feFlood floodOpacity="0" result="BackgroundImageFix" />
                        <feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
                        <feGaussianBlur stdDeviation="150" result="effect1_foregroundBlur_8119_961" />
                    </filter>
                    <filter id="b" x="333.9" y="-114.1" width="1319.18" height="1131.26" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
                        <feFlood floodOpacity="0" result="BackgroundImageFix" />
                        <feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
                        <feGaussianBlur stdDeviation="150.05" result="effect1_foregroundBlur_8119_961" />
                        <feTurbulence type="fractalNoise" baseFrequency="2 2" stitchTiles="stitch" numOctaves="3" result="noise" seed="9943" />
                        <feColorMatrix in="noise" type="luminanceToAlpha" result="alphaNoise" />
                        <feComponentTransfer in="alphaNoise" result="coloredNoise1">
                            <feFuncA type="discrete" tableValues="1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0" />
                        </feComponentTransfer>
                        <feComposite operator="in" in2="effect1_foregroundBlur_8119_961" in="coloredNoise1" result="noise1Clipped" />
                        <feFlood floodColor="rgba(0, 0, 0, 0.25)" result="color1Flood" />
                        <feComposite operator="in" in2="noise1Clipped" in="color1Flood" result="color1" />
                        <feMerge result="effect2_noise_8119_961">
                            <feMergeNode in="effect1_foregroundBlur_8119_961" />
                            <feMergeNode in="color1" />
                        </feMerge>
                    </filter>
                    <linearGradient id="c" x1="550.41" y1="500.394" x2="1343.15" y2="82.986" gradientUnits="userSpaceOnUse">
                        <stop stopColor="#F6DFF4" />
                        <stop offset=".196" stopColor="#FF6E00" />
                        <stop offset=".407" stopColor="#F8C04D" />
                        <stop offset=".586" stopColor="#93ef3eff" />
                        <stop offset=".816" stopColor="#ec4f00ff" />
                        <stop offset=".949" stopColor="#57ba00ff" />
                    </linearGradient>
                </defs>
            </svg>

            <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="true">
                {DECORATIONS.map((item) => (
                    <div
                        key={item.key}
                        className={`flower-spin absolute ${item.mobileHidden ? 'hidden lg:block' : ''}`}
                        style={{
                            top: `${item.top}%`,
                            left: `${item.left}%`,
                            transform: 'translate(-50%, -50%)',
                            animation: `flower-spin ${item.duration}s linear infinite`,
                        }}
                    >
                        <img
                            src={item.src}
                            alt=""
                            className="h-10 w-auto select-none opacity-70"
                            style={{ transform: `rotate(${item.rotation}deg) scale(${item.scale})` }}
                        />
                    </div>
                ))}
            </div>

            <div className="relative z-10 flex flex-col items-center justify-center w-full">
                <div className="flex flex-wrap items-center justify-center p-1.5 rounded-full border border-indigo-100">
                    <p className="pl-2 pr-3 text-gray-600">Trusted by Event Professionals & Clients</p>
                </div>

                <h1
                    className="text-3xl md:text-5xl/18 text-center font-semibold max-w-2xl mt-5 bg-gradient-to-r from-black to-[#748298] text-transparent bg-clip-text">
                    Create Beautiful Moments with{" "}
                    <span className="bg-[#b19316] bg-clip-text text-transparent">BloomdecoUS.</span>
                </h1>
                <p className="text-slate-600 md:text-base max-md:px-2 text-center max-w-lg mt-3">
                    A luxury event styling service creating unforgettable celebrations with custom décor and balloon artistry.
                </p>

                <button
                    onClick={() => router.push('/packages')}
                    className="flex items-center gap-2 btn hover:opacity-90 text-white px-8 py-3 mt-8 rounded-full transition">
                    <span>View Packages</span>
                    <ArrowRightIcon className="size-5" />
                </button>
            </div>
        </section>
    );
}