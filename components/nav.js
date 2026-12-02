import { useEffect, useRef } from "react";

const DEFAULT_ITEMS = [
  { label: "BUILDING HODIO",              href: "#home" },
  { label: "SOFTWARE ENGINEERING INTERN", href: "#experience" },
  { label: "CURRENTLY SHIPPING FEATURES", href: "#my-work" },
  { label: "AVAILABLE FOR FREELANCE",     href: "#contact" },
];

function scrollToId(e, href) {
  if (!href || !href.startsWith("#")) return;
  const el = document.querySelector(href);
  if (!el) return;
  e.preventDefault();
  el.scrollIntoView({ behavior: "smooth", block: "start" });
}

function CautionIcon() {
  return (
    <svg
      style={{ width: 18, height: 18, flexShrink: 0 }}
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <polygon points="12,2 22,21 2,21" fill="#141414" />
      <rect x="11" y="9" width="2" height="6" fill="#FFED00" rx="1" />
      <rect x="11" y="17" width="2" height="2" fill="#FFED00" rx="1" />
    </svg>
  );
}

// One full repetition of the content — rendered TWICE for seamless loop
function TapeSet({ items, ariaHidden }) {
  return (
    <span
      aria-hidden={ariaHidden || undefined}
      style={{
        display: "inline-flex",
        alignItems: "center",
        flexShrink: 0,
        padding: "0 1.5rem",  // small equal padding so copies butt up seamlessly
      }}
    >
      {/* CAUTION badge */}
      <span
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "0.35rem",
          marginRight: "1rem",
          fontFamily: "Impact, 'Arial Narrow Bold', sans-serif",
          fontSize: "0.9rem",
          fontWeight: 900,
          letterSpacing: "0.07em",
          color: "#141414",
          textTransform: "uppercase",
          whiteSpace: "nowrap",
        }}
      >
        <CautionIcon />
        CAUTION
      </span>

      <span style={{ color: "#141414", fontSize: "0.5rem", margin: "0 0.8rem", opacity: 0.7, flexShrink: 0 }}>◆</span>

      {items.map((item, i) => (
        <span key={i} style={{ display: "inline-flex", alignItems: "center", flexShrink: 0 }}>
          <a
            href={item.href}
            onClick={(e) => scrollToId(e, item.href)}
            tabIndex={ariaHidden ? -1 : 0}
            style={{
              display: "inline-flex",
              alignItems: "center",
              color: "#141414",
              fontFamily: "Impact, 'Arial Narrow Bold', 'Franklin Gothic Bold', sans-serif",
              fontSize: "0.9rem",
              fontWeight: 400,
              letterSpacing: "0.04em",
              textTransform: "uppercase",
              textDecoration: "none",
              whiteSpace: "nowrap",
              padding: "0 0.4rem",
              transition: "opacity 0.15s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.5")}
            onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
          >
            {item.label}
          </a>
          {i < items.length - 1 && (
            <span style={{ color: "#141414", fontWeight: 700, fontSize: "0.8rem", margin: "0 0.3rem", opacity: 0.5, flexShrink: 0 }}>
              {'//'}
            </span>
          )}
        </span>
      ))}

      <span style={{ color: "#141414", fontSize: "0.5rem", margin: "0 0.8rem", opacity: 0.7, flexShrink: 0 }}>◆</span>
    </span>
  );
}

export default function CautionTape({
  items = DEFAULT_ITEMS,
  rotation = -12,
  topOffset = "45%",
  pixelsPerSecond = 60, // scroll speed
}) {
  const trackRef = useRef(null);
  const rafRef   = useRef(null);
  const xRef     = useRef(0);
  const pauseRef = useRef(false);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    // Wait one frame so the DOM has painted and scrollWidth is accurate
    let halfWidth = 0;
    let lastTime = null;

    function step(ts) {
      // Measure on first frame after paint
      if (!lastTime) {
        halfWidth = track.scrollWidth / 2;
        lastTime = ts;
      }

      const delta = ts - lastTime;
      lastTime = ts;

      if (!pauseRef.current && halfWidth > 0) {
        xRef.current += (pixelsPerSecond * delta) / 1000;
        if (xRef.current >= halfWidth) {
          xRef.current -= halfWidth;   // snap back — invisible because copy B is identical
        }
        track.style.transform = `translateX(-${xRef.current}px)`;
      }

      rafRef.current = requestAnimationFrame(step);
    }

    rafRef.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafRef.current);
  }, [pixelsPerSecond]);

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        top: topOffset,
        transform: "translateY(-50%)",
        pointerEvents: "none",
        zIndex: 20,
      }}
    >
      {/* tape strip */}
      <div
        style={{
          position: "relative",
          width: "140vw",
          marginLeft: "-20vw",
          transform: `rotate(${rotation}deg)`,
          transformOrigin: "center center",
        }}
      >
        {/* drop shadow */}
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            left: "4%", right: "4%",
            top: "100%",
            height: 18,
            marginTop: 3,
            background: "radial-gradient(ellipse at center, rgba(0,0,0,0.25) 0%, transparent 80%)",
            filter: "blur(8px)",
          }}
        />

        {/* yellow body */}
        <div
          style={{
            position: "relative",
            height: 58  ,
            overflow: "hidden",
            background: "#FFED00",
            borderTop: "2.5px solid #141414",
            borderBottom: "2.5px solid #141414",
            pointerEvents: "auto",
          }}
          onMouseEnter={() => (pauseRef.current = true)}
          onMouseLeave={() => (pauseRef.current = false)}
        >
          {/* top chevron band */}
          <div
            aria-hidden="true"
            style={{
              position: "absolute", top: 0, left: 0, right: 0,
              height: 12, zIndex: 1, pointerEvents: "none",
              backgroundImage: "repeating-linear-gradient(62deg, #141414 0px, #141414 10px, transparent 10px, transparent 20px)",
            }}
          />

          {/* bottom chevron band */}
          <div
            aria-hidden="true"
            style={{
              position: "absolute", bottom: 0, left: 0, right: 0,
              height: 12, zIndex: 1, pointerEvents: "none",
              backgroundImage: "repeating-linear-gradient(62deg, #141414 0px, #141414 10px, transparent 10px, transparent 20px)",
            }}
          />

          {/* scrolling track */}
          <div
            ref={trackRef}
            style={{
              display: "inline-flex",
              alignItems: "center",
              height: "100%",
              whiteSpace: "nowrap",
              willChange: "transform",
              position: "relative",
              zIndex: 2,
            }}
          >
            <TapeSet items={items} />
            <TapeSet items={items} ariaHidden="true" />
          </div>
        </div>
      </div>
    </div>
  );
}
