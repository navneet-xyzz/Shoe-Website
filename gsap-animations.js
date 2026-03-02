/* ═══════════════════════════════════════════════════════════
   SOLE — GSAP Extraordinary Animation System (Premium)
   Requires: gsap.min.js + ScrollTrigger.min.js
   Focuses on perfectly smooth, elegant, and straight animations.
═══════════════════════════════════════════════════════════ */

(function () {
    'use strict';

    // ── Guard: only run if GSAP is available ──
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
        console.warn('SOLE GSAP: library not loaded.');
        return;
    }

    gsap.registerPlugin(ScrollTrigger);

    // ── Easing shorthand ──
    const E = {
        out5: 'power5.out',
        out4: 'power4.out',
        out3: 'power3.out',
        inOut: 'power2.inOut',
        expo: 'expo.out',
        elastic: 'elastic.out(1, 0.5)',
        back: 'back.out(1.2)', // Very gentle back
    };

    // ═══════════════════════════════════════
    // 1. SCROLL PROGRESS BAR
    // ═══════════════════════════════════════
    (function initScrollProgress() {
        const bar = document.getElementById('scrollProgressBar');
        if (!bar) return;
        gsap.to(bar, {
            scaleX: 1,
            ease: 'none',
            transformOrigin: 'left center',
            scrollTrigger: {
                trigger: document.documentElement,
                start: 'top top',
                end: 'bottom bottom',
                scrub: 0.3,
            },
        });
    })();

    // ═══════════════════════════════════════
    // 2. HERO — STAGGERED TITLE CHAR DROP
    // ═══════════════════════════════════════
    (function initHeroTitle() {
        const lines = document.querySelectorAll('.hero-title-line');
        if (!lines.length) return;

        lines.forEach(line => {
            // Wrap every char in a span for individual animation
            const raw = line.innerHTML;
            // Only split plain text nodes, preserve child tags
            line.innerHTML = raw.replace(
                /(<[^>]+>.*?<\/[^>]+>|[^<\s])(\s*)/g,
                (match, char, space) =>
                    `<span class="g-char" style="display:inline-block;will-change:transform;">${char}</span>${space}`
            );
        });

        // Extremely smooth, straight drop (no rotation/skew)
        gsap.from('.hero-title-line .g-char', {
            y: 60,
            opacity: 0,
            duration: 1.2,
            ease: E.expo,
            stagger: { each: 0.04, from: 'start' },
            delay: 0.3,
        });
    })();

    // ═══════════════════════════════════════
    // 3. HERO STATS — NUMBER COUNTUP (GSAP)
    // ═══════════════════════════════════════
    (function initGsapCounters() {
        document.querySelectorAll('[data-target]').forEach(el => {
            const target = parseInt(el.dataset.target, 10);
            let obj = { val: 0 };
            ScrollTrigger.create({
                trigger: el,
                start: 'top 95%',
                once: true,
                onEnter() {
                    gsap.to(obj, {
                        val: target,
                        duration: 2.2,
                        ease: 'power3.out',
                        onUpdate() {
                            el.textContent = Math.round(obj.val);
                        },
                    });
                },
            });
        });
    })();

    // ═══════════════════════════════════════
    // 4. SECTION TITLE — WORD MASK REVEAL
    //    Each word slides up from behind a mask
    // ═══════════════════════════════════════
    (function initTitleReveal() {
        document.querySelectorAll('.section-title, .chapter-title, .craft-title, .cta-title').forEach(el => {
            // Split into word wrappers
            const words = el.innerHTML.split(/(\s+)/);
            el.innerHTML = words.map(w =>
                w.trim()
                    ? `<span class="g-word-wrap" style="display:inline-block;overflow:hidden;vertical-align:bottom;"><span class="g-word" style="display:inline-block;will-change:transform;">${w}</span></span>`
                    : w
            ).join('');

            gsap.from(el.querySelectorAll('.g-word'), {
                y: '105%',
                duration: 1.2,
                ease: E.expo,
                stagger: 0.08,
                scrollTrigger: {
                    trigger: el,
                    start: 'top 85%',
                    once: true,
                },
            });
        });
    })();

    // ═══════════════════════════════════════
    // 5. SECTION EYEBROW — LINE WIPE
    // ═══════════════════════════════════════
    (function initEyebrowReveal() {
        document.querySelectorAll('.section-eyebrow, .chapter-label').forEach(el => {
            gsap.from(el, {
                clipPath: 'inset(0 100% 0 0)',
                opacity: 0,
                duration: 1.2,
                ease: E.out4,
                scrollTrigger: {
                    trigger: el,
                    start: 'top 90%',
                    once: true,
                },
            });
        });
    })();

    // ═══════════════════════════════════════
    // 6. STORY IMAGES — CLIP-PATH REVEAL & SLOW ZOOM
    // ═══════════════════════════════════════
    (function initImageReveal() {
        document.querySelectorAll('.story-img-frame').forEach(frame => {
            const img = frame.querySelector('.story-img');
            if (!img) return;

            gsap.fromTo(frame,
                { clipPath: 'inset(100% 0% 0% 0%)' },
                {
                    clipPath: 'inset(0% 0% 0% 0%)',
                    duration: 1.6,
                    ease: E.out5,
                    scrollTrigger: {
                        trigger: frame,
                        start: 'top 80%',
                        once: true,
                    },
                }
            );

            // Extremely subtle slow zoom out as it unveils
            gsap.fromTo(img,
                { scale: 1.15 },
                {
                    scale: 1,
                    duration: 2,
                    ease: E.out4,
                    scrollTrigger: {
                        trigger: frame,
                        start: 'top 80%',
                        once: true,
                    },
                }
            );
        });
    })();

    // ═══════════════════════════════════════
    // 7. STORY TEXT — ELEGANT SLIDE REVEAL
    // ═══════════════════════════════════════
    (function initStoryText() {
        document.querySelectorAll('.reveal-left').forEach(el => {
            gsap.from(el, {
                x: -40,
                opacity: 0,
                duration: 1.4,
                ease: E.out4,
                scrollTrigger: { trigger: el, start: 'top 85%', once: true },
            });
        });
        document.querySelectorAll('.reveal-right').forEach(el => {
            gsap.from(el, {
                x: 40,
                opacity: 0,
                duration: 1.4,
                ease: E.out4,
                scrollTrigger: { trigger: el, start: 'top 85%', once: true },
            });
        });
        document.querySelectorAll('.reveal-up').forEach(el => {
            gsap.from(el, {
                y: 30,
                opacity: 0,
                duration: 1.2,
                ease: E.out4,
                scrollTrigger: { trigger: el, start: 'top 88%', once: true },
            });
        });
    })();

    // ═══════════════════════════════════════
    // 8. PRODUCT CARDS — STAGGERED FADE-UP
    //    (Clean, straight animation — no tilt)
    // ═══════════════════════════════════════
    (function initProductCards() {
        const grid = document.getElementById('productsGrid');
        if (!grid) return;
        const cards = grid.querySelectorAll('.product-card');

        gsap.from(cards, {
            y: 60,
            opacity: 0,
            duration: 1,
            ease: E.expo,
            stagger: 0.1,
            scrollTrigger: {
                trigger: grid,
                start: 'top 82%',
                once: true,
            },
        });
    })();

    // ═══════════════════════════════════════
    // 9. CRAFT FEATURES — STAGGER TIMELINE
    // ═══════════════════════════════════════
    (function initCraftFeatures() {
        const features = document.querySelectorAll('.craft-feature');
        if (!features.length) return;

        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: '.craft-features',
                start: 'top 75%',
                once: true,
            },
        });

        tl.from(features, {
            y: 40,
            opacity: 0,
            duration: 1,
            ease: E.out4,
            stagger: 0.15,
        });

        features.forEach(f => {
            const icon = f.querySelector('.feature-icon');
            if (icon) {
                tl.from(icon, {
                    scale: 0,
                    duration: 0.6,
                    ease: E.back,
                }, '<0.1');
            }
        });
    })();

    // ═══════════════════════════════════════
    // 10. TESTIMONIALS — SMOOTH CASCADE
    // ═══════════════════════════════════════
    (function initTestimonials() {
        const cards = document.querySelectorAll('.testimonial-card');
        if (!cards.length) return;

        gsap.from(cards, {
            y: 50,
            opacity: 0,
            duration: 1.2,
            ease: E.expo,
            stagger: 0.15,
            scrollTrigger: {
                trigger: '.testimonials-track',
                start: 'top 80%',
                once: true,
            },
        });
    })();

    // ═══════════════════════════════════════
    // 11. FEATURE BANNER — SCALE IN
    // ═══════════════════════════════════════
    (function initFeatureBanner() {
        gsap.from('.feature-item', {
            scale: 0.9,
            opacity: 0,
            y: 20,
            duration: 1,
            ease: E.out4,
            stagger: 0.12,
            scrollTrigger: {
                trigger: '.feature-banner',
                start: 'top 85%',
                once: true,
            },
        });
    })();

    // ═══════════════════════════════════════
    // 12. CTA SECTION — ELEGANT ENTRANCE
    // ═══════════════════════════════════════
    (function initCTA() {
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: '.cta-section',
                start: 'top 75%',
                once: true,
            },
        });

        tl.from('.cta-section .section-eyebrow', {
            clipPath: 'inset(0 100% 0 0)',
            opacity: 0,
            duration: 1.2,
            ease: E.out4,
        })
            .from('.cta-section .btn', {
                y: 30,
                opacity: 0,
                duration: 1,
                ease: E.out4,
                stagger: 0.15,
            }, '-=0.6')
            .from('.cta-newsletter', {
                y: 20,
                opacity: 0,
                duration: 1,
                ease: E.out4,
            }, '-=0.8');
    })();

    // ═══════════════════════════════════════
    // 13. FOOTER — STAGGER COLUMNS
    // ═══════════════════════════════════════
    (function initFooter() {
        gsap.from('.footer-container > *', {
            y: 40,
            opacity: 0,
            duration: 1.2,
            ease: E.out4,
            stagger: 0.12,
            scrollTrigger: {
                trigger: '.footer-container',
                start: 'top 90%',
                once: true,
            },
        });
    })();

    // ═══════════════════════════════════════
    // 14. HERO VISUAL — FADE FLOAT
    // ═══════════════════════════════════════
    (function initHeroVisual() {
        gsap.from('.hero-visual', {
            y: 40,
            opacity: 0,
            duration: 1.8,
            ease: E.expo,
            delay: 0.8,
        });

        // Animate tags simply popping in
        gsap.from('.floating-tag', {
            scale: 0.8,
            opacity: 0,
            duration: 1,
            ease: E.out4,
            stagger: 0.2,
            delay: 1.4,
        });
    })();

    // ═══════════════════════════════════════
    // 15. HERO CONTENT — STAGGER REVEAL
    // ═══════════════════════════════════════
    (function initHeroContent() {
        const tl = gsap.timeline({ delay: 0.6 });
        tl.from('.hero-eyebrow', { opacity: 0, y: 15, duration: 1, ease: E.out3 })
            .from('.hero-subtitle', { opacity: 0, y: 20, duration: 1, ease: E.out3 }, '-=0.6')
            .from('.hero-cta .btn', { opacity: 0, y: 20, duration: 1, ease: E.out4, stagger: 0.15 }, '-=0.6')
            .from('.hero-stats', { opacity: 0, y: 15, duration: 1, ease: E.out3 }, '-=0.6');
    })();

    // ═══════════════════════════════════════
    // 16. MAGNETIC BUTTON EFFECT
    //     (Kept subtle so it feels premium)
    // ═══════════════════════════════════════
    (function initMagneticButtons() {
        const magnetics = document.querySelectorAll('.btn-primary, .btn-primary-light');
        magnetics.forEach(btn => {
            btn.addEventListener('mousemove', e => {
                const rect = btn.getBoundingClientRect();
                const cx = rect.left + rect.width / 2;
                const cy = rect.top + rect.height / 2;
                // Reduced intensity for a more mature feel
                const dx = (e.clientX - cx) * 0.2;
                const dy = (e.clientY - cy) * 0.2;
                gsap.to(btn, { x: dx, y: dy, duration: 0.6, ease: 'power2.out' });
            });
            btn.addEventListener('mouseleave', () => {
                gsap.to(btn, { x: 0, y: 0, duration: 0.8, ease: E.elastic });
            });
        });
    })();

    // ═══════════════════════════════════════
    // 17. MARQUEE — SMOOTH SCROLL SCRUB
    // ═══════════════════════════════════════
    (function initMarqueeScroll() {
        const track = document.querySelector('.marquee-track');
        if (!track) return;

        // Very gentle shift based on scroll
        gsap.to(track, {
            xPercent: -15,
            ease: "none",
            scrollTrigger: {
                trigger: ".marquee-wrapper",
                start: "top bottom",
                end: "bottom top",
                scrub: 1
            }
        });
    })();

    // ═══════════════════════════════════════
    // 18. HERO BACKGROUND ORBS — SLOW DEPTH
    // ═══════════════════════════════════════
    (function initOrbParallax() {
        const orbs = [
            { el: '.hero-orb-1', yFactor: -80 },
            { el: '.hero-orb-2', yFactor: -40 },
            { el: '.hero-orb-3', yFactor: -60 },
        ];
        orbs.forEach(({ el, yFactor }) => {
            const node = document.querySelector(el);
            if (!node) return;
            gsap.to(node, {
                y: yFactor,
                ease: 'none',
                scrollTrigger: {
                    trigger: '.hero',
                    start: 'top top',
                    end: 'bottom top',
                    scrub: 2,
                },
            });
        });
    })();

    // ═══════════════════════════════════════
    // 19. NAVBAR LOGO — SMOOTH FADE
    // ═══════════════════════════════════════
    (function initNavLogo() {
        gsap.from('.nav-logo', {
            opacity: 0,
            y: -10,
            duration: 1.2,
            ease: E.expo,
            delay: 0.2,
        });
        gsap.from('.nav-links li', {
            opacity: 0,
            y: -10,
            duration: 0.8,
            ease: E.out3,
            stagger: 0.08,
            delay: 0.4,
        });
        gsap.from('.nav-icon-btn', {
            opacity: 0,
            y: -10,
            duration: 0.8,
            ease: E.out3,
            stagger: 0.1,
            delay: 0.7,
        });
    })();

    // ═══════════════════════════════════════
    // 20. SCROLL-DRIVEN SECTION NUMBER
    // ═══════════════════════════════════════
    (function initSectionIndicator() {
        const indicator = document.createElement('div');
        indicator.id = 'sectionIndicator';
        indicator.innerHTML = `
      <div class="si-line"></div>
      <span class="si-num">01</span>
    `;
        document.body.appendChild(indicator);

        const sections = ['#hero', '#story', '#collection', '#craft', '#testimonials', '#shop'];
        const labels = ['01', '02', '03', '04', '05', '06'];

        sections.forEach((sel, i) => {
            const el = document.querySelector(sel);
            if (!el) return;
            ScrollTrigger.create({
                trigger: el,
                start: 'top 50%',
                end: 'bottom 50%',
                onEnter: () => updateIndicator(labels[i]),
                onEnterBack: () => updateIndicator(labels[i]),
            });
        });

        let currentNum = null;
        function updateIndicator(num) {
            if (num === currentNum) return;
            currentNum = num;
            const numEl = indicator.querySelector('.si-num');
            gsap.to(numEl, {
                opacity: 0, y: -5, duration: 0.3, ease: 'power1.in', onComplete() {
                    numEl.textContent = num;
                    gsap.to(numEl, { opacity: 1, y: 0, duration: 0.4, ease: E.out3 });
                }
            });
        }
    })();

    // ═══════════════════════════════════════
    // 21. STORY PARAGRAPH TEXT — FADE UP
    // ═══════════════════════════════════════
    (function initParagraphReveal() {
        document.querySelectorAll('.chapter-text p, .craft-subtitle, .hero-subtitle').forEach(p => {
            gsap.from(p, {
                opacity: 0,
                y: 20,
                duration: 1.2,
                ease: E.out4,
                scrollTrigger: {
                    trigger: p,
                    start: 'top 90%',
                    once: true,
                },
            });
        });
    })();

    // ═══════════════════════════════════════
    // 22. COLLECTION FILTER BAR ENTRANCE
    // ═══════════════════════════════════════
    (function initFilterBar() {
        gsap.from('.filter-btn', {
            opacity: 0,
            y: 15,
            duration: 0.8,
            ease: E.out4,
            stagger: 0.08,
            scrollTrigger: {
                trigger: '.filter-bar',
                start: 'top 90%',
                once: true,
            },
        });
    })();

    // ═══════════════════════════════════════
    // 23. STOCK BAR — ANIMATE FILL ON REVEAL
    // ═══════════════════════════════════════
    (function initStockBars() {
        document.querySelectorAll('.flex-stock-fill, .stock-fill').forEach(fill => {
            const targetWidth = fill.style.width;
            fill.style.width = '0%';
            gsap.to(fill, {
                width: targetWidth,
                duration: 1.6,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: fill,
                    start: 'top 90%',
                    once: true,
                },
            });
        });
    })();

    console.log('%c SOLE GSAP ™ ', 'background:#7c3aed; color:#fff; font-size:13px; font-weight:bold; padding:4px 16px; border-radius:4px;');
    console.log('%c Ultra-premium straight animations loaded.', 'color:#f5a623; font-size:11px;');

})();
