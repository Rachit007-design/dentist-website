import { useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Star } from "lucide-react";

const badges = [
  { label: "5.0★ Rated", sub: "891+ Reviews" },
  { label: "15+ Years", sub: "of Excellence" },
  { label: "Pain-Free", sub: "Dentistry" },
];

const HeroSection = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    // Autoplay video
    const v = videoRef.current;
    if (v) { v.muted = true; v.play().catch(() => {}); }

    // Parallax — video moves at 40% of scroll speed (premium slow feel)
    const onScroll = () => {
      if (!videoRef.current || !sectionRef.current) return;
      const scrolled = window.scrollY;
      const sectionH = sectionRef.current.offsetHeight;
      if (scrolled > sectionH) return;
      // translateY by a fraction of scroll — creates depth/parallax
      videoRef.current.style.transform = `translateY(${scrolled * 0.35}px) scale(1.05)`;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[100dvh] flex items-center overflow-hidden bg-charcoal"
    >

      {/* ── VIDEO LAYER — overflows for parallax headroom ── */}
      <div className="absolute inset-0">
        <video
          ref={videoRef}
          src="/hero-dental.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover object-center will-change-transform scale-105"
          style={{ transformOrigin: "center top" }}
          aria-hidden="true"
        />

        {/* Base exposure reduction — dims entire video uniformly */}
        <div className="absolute inset-0 bg-charcoal/60" />

        {/* Left-heavy gradient — extra darkening behind text column */}
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal/70 via-charcoal/30 to-transparent" />

        {/* Top fade — absorbs into floating navbar */}
        <div className="absolute top-0 left-0 right-0 h-36 bg-gradient-to-b from-charcoal/55 to-transparent" />

        {/* Subtle emerald brand warmth */}
        <div className="absolute inset-0 bg-[hsl(162_65%_12%/0.08)]" />
      </div>

      {/* Grain texture — premium feel */}
      <div
        className="absolute inset-0 opacity-[0.018] pointer-events-none mix-blend-overlay"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E\")",
        }}
      />

      {/* ── CONTENT ── */}
      <div className="relative container pt-36 pb-24">
        <div className="max-w-[600px]">

          {/* Eyebrow pill */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-accent/35 bg-accent/8 mb-8"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
            <span className="text-[11px] font-semibold text-accent/85 tracking-widest uppercase">
              Meerut's Premier Dental Clinic
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-5xl md:text-[4.5rem] font-bold leading-[1.02] tracking-tight text-white mb-6"
          >
            Where Precision<br />
            Meets&nbsp;<span className="text-gradient-emerald">Artistry.</span>
          </motion.h1>

          {/* Subtext */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-[1.05rem] text-white/55 max-w-md mb-10 leading-relaxed"
          >
            Led by{" "}
            <strong className="text-white/85 font-semibold">Dr. Anusar Gupta</strong>{" "}
            (MDS, KGMC Lucknow) and{" "}
            <strong className="text-white/85 font-semibold">Dr. Garima Gupta</strong>
            {" "}— painless root canals, dental implants, laser dentistry, and smile transformations.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col sm:flex-row gap-3 mb-16"
          >
            <a
              href="https://wa.me/919897777671?text=Hi%2C%20I%20came%20from%20your%20website%20and%20would%20like%20to%20book%20an%20appointment%20at%20Dr.%20Gupta%20Superspecialized%20Dentistry."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-accent text-white text-[0.92rem] font-semibold hover:bg-accent/88 active:scale-[0.97] transition-all duration-200 shadow-[0_0_22px_hsl(162_65%_30%/0.4)] hover:shadow-[0_0_36px_hsl(162_65%_30%/0.58)] group"
            >
              Book a Free Consultation
              <span className="w-5 h-5 rounded-full bg-white/15 flex items-center justify-center group-hover:translate-x-0.5 transition-transform">
                <ArrowRight className="w-3 h-3" />
              </span>
            </a>
            <a
              href="#treatments"
              className="inline-flex items-center justify-center px-7 py-3.5 rounded-full border border-white/20 text-white/75 text-[0.92rem] font-medium hover:border-white/35 hover:text-white hover:bg-white/6 active:scale-[0.97] transition-all duration-200 backdrop-blur-sm"
            >
              View Treatments
            </a>
          </motion.div>

          {/* Trust badges */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.42, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center gap-5"
          >
            {badges.map((b, i) => (
              <div key={i} className="flex items-center gap-3">
                {i > 0 && (
                  <div className="w-px h-6 bg-white/12 hidden sm:block" />
                )}
                <div>
                  <div className="text-sm font-bold text-white/90">{b.label}</div>
                  <div className="text-xs text-white/40">{b.sub}</div>
                </div>
              </div>
            ))}
            <div className="flex items-center gap-3">
              <div className="w-px h-6 bg-white/12 hidden sm:block" />
              <div className="flex items-center gap-0.5">
                {[...Array(5)].map((_, si) => (
                  <Star key={si} className="w-3 h-3 fill-gold text-gold" />
                ))}
              </div>
              <div className="text-xs text-white/40">Google Verified</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;