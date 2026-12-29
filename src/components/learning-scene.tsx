"use client";

import type { CSSProperties } from "react";

export type LearningSceneKind =
  | "hero"
  | "counterfeit"
  | "lab"
  | "law"
  | "field-check"
  | "ecosystem"
  | "inspection"
  | "retailer";

const SCENE_COPY: Record<LearningSceneKind, { title: string; eyebrow: string }> = {
  hero: { title: "মাঠ থেকে নিরাপদ বাজার", eyebrow: "বাংলাদেশের কৃষি" },
  counterfeit: { title: "আসল পণ্য চিনুন", eyebrow: "ভেজাল প্রতিরোধ" },
  lab: { title: "পরীক্ষা ও প্রমাণ", eyebrow: "মান যাচাই" },
  law: { title: "আইনের কাঠামো", eyebrow: "৩৬টি ধারা" },
  "field-check": { title: "পাঁচ ধাপে যাচাই", eyebrow: "মাঠ পর্যায়" },
  ecosystem: { title: "মানুষ ও প্রকৃতি", eyebrow: "পরিবেশ সুরক্ষা" },
  inspection: { title: "তদারকি ও জবাবদিহি", eyebrow: "আইন প্রয়োগ" },
  retailer: { title: "বিশ্বাসের ব্যবসা", eyebrow: "দায়িত্বশীল বিক্রেতা" },
};

export function LearningScene({
  scene,
  compact = false,
  className = "",
}: {
  scene: LearningSceneKind;
  compact?: boolean;
  className?: string;
}) {
  // Keep the illustration render-safe if a future caller passes an unknown scene key.
  const copy = SCENE_COPY[scene] ?? SCENE_COPY.hero;
  const style: CSSProperties = compact ? { minHeight: 150 } : { minHeight: 250 };
  return (
    <div className={`learning-scene ${className}`} style={style} role="img" aria-label={`${copy.eyebrow}: ${copy.title}`}>
      <svg viewBox="0 0 640 420" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id={`sky-${scene}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#dff2e4" />
            <stop offset="55%" stopColor="#a8d3b4" />
            <stop offset="100%" stopColor="#5c9876" />
          </linearGradient>
          <linearGradient id={`field-${scene}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#8fbe70" />
            <stop offset="100%" stopColor="#1c704e" />
          </linearGradient>
          <linearGradient id={`glass-${scene}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#f8fff9" stopOpacity=".9" />
            <stop offset="100%" stopColor="#b7dfc7" stopOpacity=".48" />
          </linearGradient>
          <filter id={`shadow-${scene}`} x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="9" />
          </filter>
        </defs>
        <rect width="640" height="420" fill={`url(#sky-${scene})`} />
        <circle cx="500" cy="78" r="43" fill="#fff2bd" opacity=".82" />
        <circle cx="500" cy="78" r="65" fill="#fff2bd" opacity=".2" />
        <path d="M0 230 Q105 142 220 218 T450 196 T640 205 V420 H0Z" fill="#77ad79" opacity=".82" />
        <path d="M0 270 Q120 190 250 255 T500 235 T640 245 V420 H0Z" fill="#367e5b" />
        <path d="M0 310 Q160 270 300 302 T640 290 V420 H0Z" fill={`url(#field-${scene})`} />
        <g opacity=".28" stroke="#e3f4c7" strokeWidth="3" fill="none">
          <path d="M-20 350 Q150 290 320 350 T680 340" />
          <path d="M-20 380 Q150 320 320 380 T680 370" />
          <path d="M60 420 Q170 340 250 420 M280 420 Q380 330 470 420 M470 420 Q550 350 650 410" />
        </g>
        <g className="scene-float" opacity=".88">
          <path d="M58 235 L90 180 L122 235Z" fill="#f5d98b" />
          <rect x="67" y="235" width="47" height="50" rx="3" fill="#f7e8c7" />
          <path d="M51 236 L90 207 L130 236" fill="none" stroke="#9c6545" strokeWidth="9" strokeLinecap="round" />
          <rect x="84" y="251" width="13" height="34" fill="#8a654b" />
        </g>
        {scene === "hero" && (
          <g className="scene-float-delayed">
            <path d="M345 420 L405 205 L500 205 L560 420Z" fill="#1d6549" opacity=".55" />
            <path d="M375 236 L445 175 L515 236" fill="#a94e40" />
            <rect x="388" y="236" width="114" height="104" rx="5" fill="#fff5df" />
            <rect x="405" y="254" width="80" height="11" rx="4" fill="#0a684b" />
            <rect x="405" y="276" width="58" height="7" rx="3" fill="#c8a45c" />
            <rect x="405" y="292" width="72" height="7" rx="3" fill="#c8a45c" />
            <circle cx="445" cy="318" r="11" fill="#d74b52" />
            <path d="M435 340 L435 372 M455 340 L455 372" stroke="#0a684b" strokeWidth="9" strokeLinecap="round" />
            <path d="M425 350 L465 350" stroke="#0a684b" strokeWidth="8" strokeLinecap="round" />
          </g>
        )}
        {scene === "counterfeit" && (
          <g className="scene-float">
            <rect x="330" y="185" width="165" height="155" rx="18" fill="#fff9e9" stroke="#fff" strokeWidth="7" />
            <rect x="360" y="165" width="105" height="27" rx="6" fill="#176b4c" />
            <rect x="350" y="218" width="125" height="66" rx="8" fill="#d8e9d6" />
            <path d="M365 239 H460 M365 253 H435 M365 267 H450" stroke="#267453" strokeWidth="6" strokeLinecap="round" />
            <circle cx="450" cy="315" r="27" fill="#f2d58b" stroke="#fff" strokeWidth="7" />
            <circle cx="450" cy="315" r="13" fill="#fff8df" />
            <path d="M470 336 L505 372" stroke="#fff" strokeWidth="13" strokeLinecap="round" />
            <path d="M344 202 L480 202" stroke="#f04a5f" strokeWidth="5" strokeDasharray="8 8" />
          </g>
        )}
        {scene === "lab" && (
          <g className="scene-float">
            <path d="M385 175 H435 M400 175 V245 L360 325 Q350 350 382 350 H475 Q505 350 492 325 L450 245 V175" fill={`url(#glass-${scene})`} stroke="#f8fff9" strokeWidth="9" strokeLinejoin="round" />
            <path d="M374 303 Q425 278 482 303 L496 332 Q500 345 475 345 H383 Q360 345 369 328Z" fill="#4fa8a0" opacity=".9" />
            <circle cx="410" cy="294" r="8" fill="#e6fff5" />
            <circle cx="445" cy="315" r="6" fill="#e6fff5" />
            <path d="M510 205 Q550 180 565 205 L565 265 H510Z" fill="#1c6048" />
            <path d="M510 205 L540 175 L565 205" fill="#f2d58b" />
          </g>
        )}
        {scene === "law" && (
          <g className="scene-float">
            <path d="M335 205 L455 145 L575 205Z" fill="#fff0c7" />
            <path d="M350 205 H560 V225 H350Z" fill="#a96a4d" />
            {[370,420,470,520].map((x) => <rect key={x} x={x} y="225" width="18" height="125" rx="4" fill="#fff4dc" />)}
            <rect x="340" y="350" width="230" height="18" rx="5" fill="#f4e4c6" />
            <rect x="400" y="260" width="90" height="70" rx="6" fill="#0a684b" />
            <path d="M445 270 V320 M420 285 H470" stroke="#f5d98b" strokeWidth="8" strokeLinecap="round" />
          </g>
        )}
        {scene === "field-check" && (
          <g className="scene-float">
            <circle cx="420" cy="190" r="27" fill="#8b5d43" />
            <path d="M392 186 Q420 138 448 186" fill="#f2d58b" />
            <path d="M385 220 Q420 202 455 220 L470 330 H370Z" fill="#f3f0d9" />
            <path d="M385 250 L345 305 M455 250 L490 300" stroke="#8b5d43" strokeWidth="17" strokeLinecap="round" />
            <rect x="470" y="262" width="76" height="90" rx="7" fill="#fff9e9" stroke="#fff" strokeWidth="6" />
            <path d="M485 285 H530 M485 302 H520 M485 319 H530" stroke="#176b4c" strokeWidth="5" strokeLinecap="round" />
            <path d="M500 338 L512 350 L535 326" stroke="#f04a5f" strokeWidth="6" fill="none" strokeLinecap="round" />
          </g>
        )}
        {scene === "ecosystem" && (
          <g className="scene-float-delayed">
            <path d="M350 325 Q420 260 505 315 T650 310 V420 H320Z" fill="#4ca4a2" />
            <path d="M330 350 Q425 300 520 350 T660 345" fill="none" stroke="#d8f5e7" strokeWidth="8" opacity=".7" />
            <path d="M430 305 V195" stroke="#72563c" strokeWidth="17" strokeLinecap="round" />
            <circle cx="430" cy="180" r="62" fill="#1c7652" />
            <circle cx="390" cy="204" r="38" fill="#368d5e" />
            <circle cx="468" cy="207" r="42" fill="#2b865a" />
            <path d="M520 250 Q560 215 600 245" stroke="#f8fff9" strokeWidth="7" fill="none" strokeLinecap="round" />
          </g>
        )}
        {scene === "inspection" && (
          <g className="scene-float">
            <rect x="355" y="210" width="190" height="145" rx="12" fill="#f8f0d9" />
            <path d="M380 240 H520 M380 266 H520 M380 292 H490" stroke="#1d704f" strokeWidth="8" strokeLinecap="round" />
            <circle cx="465" cy="175" r="29" fill="#8b5d43" />
            <path d="M435 175 Q465 127 495 175" fill="#e0ba74" />
            <path d="M420 212 Q465 190 510 212 L520 235 H410Z" fill="#0c6048" />
            <path d="M470 310 L490 330 L530 285" stroke="#e84c5f" strokeWidth="10" fill="none" strokeLinecap="round" />
          </g>
        )}
        {scene === "retailer" && (
          <g className="scene-float">
            <circle cx="390" cy="190" r="28" fill="#8b5d43" />
            <circle cx="500" cy="190" r="28" fill="#a56e4b" />
            <path d="M360 222 Q390 205 420 222 L430 320 H350Z" fill="#e9efe0" />
            <path d="M470 222 Q500 205 530 222 L540 320 H460Z" fill="#176b4c" />
            <path d="M410 255 L455 280 L480 255" stroke="#8b5d43" strokeWidth="16" strokeLinecap="round" fill="none" />
            <path d="M410 255 L455 280 L480 255" stroke="#f2d58b" strokeWidth="6" strokeLinecap="round" fill="none" />
            <path d="M355 320 H535" stroke="#fff4dc" strokeWidth="9" strokeLinecap="round" />
          </g>
        )}
        <g className="scene-float-delayed" fill="none" stroke="#f7f3d5" strokeWidth="4" opacity=".85">
          <path d="M175 285 Q190 245 205 285 M195 285 Q210 240 225 285" />
          <path d="M220 310 Q235 270 250 310 M240 310 Q255 265 270 310" />
        </g>
        <rect x="20" y="20" width="600" height="380" rx="24" fill="none" stroke="#fff" strokeOpacity=".28" strokeWidth="2" />
      </svg>
      <div className="pointer-events-none absolute left-4 top-4 z-10 max-w-[70%] rounded-lg border border-white/30 bg-[#073d30]/55 px-3 py-2 text-white shadow-lg backdrop-blur">
        <p className="text-[9px] font-semibold uppercase tracking-[.18em] text-[#f5d98b]">{copy.eyebrow}</p>
        <p className="font-serif-bn text-xs font-bold sm:text-sm">{copy.title}</p>
      </div>
    </div>
  );
}
