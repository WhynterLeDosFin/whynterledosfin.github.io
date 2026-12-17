import React, { useEffect, useRef, useState } from 'react';
import vPng from '../assets/img/VPNGed.png';
import thinkingPng from '../assets/img/ThinkingPNGed.png';
import styles from './cssModules/HeroParallax.module.scss';

interface HeroParallaxProps {
    renderPresentation: (targetFrameNode: React.ReactNode) => React.ReactNode;
}

const clamp01 = (v: number) => Math.max(0, Math.min(1, v));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const easeInOutCubic = (t: number) =>
    t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

export const HeroParallax: React.FC<HeroParallaxProps> = ({ renderPresentation }) => {
    const rootRef = useRef<HTMLDivElement | null>(null);
    const heroStageRef = useRef<HTMLDivElement | null>(null);
    const viewportProbeRef = useRef<HTMLDivElement | null>(null);
    const startSlotRef = useRef<HTMLDivElement | null>(null);
    const targetFrameRef = useRef<HTMLDivElement | null>(null);
    const flyingLayerRef = useRef<HTMLDivElement | null>(null);
    const flyingVRef = useRef<HTMLImageElement | null>(null);
    const flyingThinkingRef = useRef<HTMLImageElement | null>(null);
    const dockedThinkingRef = useRef<HTMLImageElement | null>(null);
    const dockedVRef = useRef<HTMLImageElement | null>(null);
    const dockedGlowRef = useRef<HTMLDivElement | null>(null);
    const gridLayerRef = useRef<HTMLDivElement | null>(null);
    const glowLayerRef = useRef<HTMLDivElement | null>(null);
    const neonFrameRef = useRef<HTMLDivElement | null>(null);
    const headlineRef = useRef<HTMLDivElement | null>(null);

    const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

    useEffect(() => {
        const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
        setPrefersReducedMotion(mq.matches);
        const onChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
        mq.addEventListener('change', onChange);
        return () => mq.removeEventListener('change', onChange);
    }, []);

    useEffect(() => {
        if (prefersReducedMotion) return;

        let rafId = 0;

        const update = () => {
            const root = rootRef.current;
            const startSlot = startSlotRef.current;
            const targetFrame = targetFrameRef.current;
            const flyingLayer = flyingLayerRef.current;
            const heroStage = heroStageRef.current;

            if (!root || !startSlot || !targetFrame || !flyingLayer || !heroStage) return;

            const rootRect = root.getBoundingClientRect();
            const startRect = startSlot.getBoundingClientRect();
            const targetRect = targetFrame.getBoundingClientRect();
            const heroRect = heroStage.getBoundingClientRect();
            const lvhHeight = viewportProbeRef.current
                ? viewportProbeRef.current.getBoundingClientRect().height
                : window.innerHeight;
            const fullViewportBottom = Math.max(window.innerHeight, lvhHeight);

            // Phase 1 ends the exact moment targetFrame's bottom edge enters the true viewport bottom
            const targetDocBottom = targetRect.bottom + window.scrollY;
            const targetDocTop = targetRect.top + window.scrollY;
            const dockScroll = Math.max(160, targetDocBottom - fullViewportBottom);

            // Phase 2 settles when targetFrame is comfortably framed below the navbar
            const desiredTargetTop = Math.max(110, Math.min(240, window.innerHeight * 0.22));
            const settledScroll = Math.max(dockScroll + 160, targetDocTop - desiredTargetTop);

            const glideProgress = clamp01(window.scrollY / dockScroll);
            const easedGlide = easeInOutCubic(glideProgress);

            // Background & hero UI parallax layers
            const scrollInHero = clamp01(-heroRect.top / Math.max(1, heroRect.height));
            if (gridLayerRef.current) {
                gridLayerRef.current.style.transform = `translate3d(0, ${scrollInHero * 60}px, 0)`;
                gridLayerRef.current.style.opacity = `${1 - clamp01(glideProgress * 1.2)}`;
            }
            if (glowLayerRef.current) {
                glowLayerRef.current.style.transform = `translate3d(-50%, ${scrollInHero * -40}px, 0) scale(${1 - glideProgress * 0.2})`;
                glowLayerRef.current.style.opacity = `${1 - clamp01(glideProgress * 1.15)}`;
            }
            if (neonFrameRef.current) {
                neonFrameRef.current.style.transform = `scale(${1 + glideProgress * 0.04})`;
                neonFrameRef.current.style.opacity = `${1 - clamp01(glideProgress * 1.4)}`;
            }
            if (headlineRef.current) {
                headlineRef.current.style.transform = `translate3d(0, ${-glideProgress * 70}px, 0)`;
                headlineRef.current.style.opacity = `${1 - clamp01(glideProgress * 1.9)}`;
            }

            // Compute flying portrait transform from true viewport-bottom start -> targetFrame
            const baseW = Math.max(1, targetRect.width);
            const baseH = Math.max(1, targetRect.height);

            const startCenterX = startRect.left + startRect.width / 2;
            const targetCenterX = targetRect.left + targetRect.width / 2;

            const startScale = Math.min(startRect.width / baseW, startRect.height / baseH);
            const currentScale = lerp(startScale, 1, easedGlide);
            const currentCenterX = lerp(startCenterX, targetCenterX, easedGlide);

            // Position relative to parallaxRoot (non-fixed) so mobile Safari renders beneath its floating bar
            const currentBottom = fullViewportBottom;
            const tx = currentCenterX - rootRect.left - baseW / 2;
            const ty = currentBottom - rootRect.top - baseH;

            const isDocked = window.scrollY >= dockScroll;

            // Crossfade VPNGed -> ThinkingPNGed smoothly as targetFrame rises into view
            const fadeSpan = Math.max(120, (settledScroll - dockScroll) * 0.85);
            const fadeProgress = isDocked
                ? clamp01((window.scrollY - dockScroll) / fadeSpan)
                : 0;

            flyingLayer.style.width = `${baseW}px`;
            flyingLayer.style.height = `${baseH}px`;
            flyingLayer.style.transform = `translate3d(${tx}px, ${ty}px, 0) scale(${currentScale})`;
            flyingLayer.style.opacity = isDocked ? '0' : '1';
            flyingLayer.style.visibility = isDocked ? 'hidden' : 'visible';

            if (flyingVRef.current) {
                flyingVRef.current.style.opacity = '1';
            }
            if (flyingThinkingRef.current) {
                flyingThinkingRef.current.style.opacity = '0';
            }

            if (dockedVRef.current) {
                dockedVRef.current.style.opacity = isDocked ? `${1 - fadeProgress}` : '0';
            }
            if (dockedThinkingRef.current) {
                dockedThinkingRef.current.style.opacity = isDocked ? `${fadeProgress}` : '0';
            }
            if (dockedGlowRef.current) {
                if (fadeProgress >= 0.35) {
                    dockedGlowRef.current.classList.add(styles.frameDockedGlowActive);
                } else {
                    dockedGlowRef.current.classList.remove(styles.frameDockedGlowActive);
                }
            }
        };

        const scheduleUpdate = () => {
            cancelAnimationFrame(rafId);
            rafId = requestAnimationFrame(update);
        };

        update();
        window.addEventListener('scroll', scheduleUpdate, { passive: true });
        window.addEventListener('resize', scheduleUpdate);

        return () => {
            cancelAnimationFrame(rafId);
            window.removeEventListener('scroll', scheduleUpdate);
            window.removeEventListener('resize', scheduleUpdate);
        };
    }, [prefersReducedMotion]);

    const targetFrameNode = (
        <div ref={targetFrameRef} className={styles.targetFrame}>
            <div className={styles.frameCorners} aria-hidden="true">
                <span className={`${styles.corner} ${styles.cornerTopLeft}`} />
                <span className={`${styles.corner} ${styles.cornerTopRight}`} />
                <span className={`${styles.corner} ${styles.cornerBottomLeft}`} />
                <span className={`${styles.corner} ${styles.cornerBottomRight}`} />
            </div>
            <div
                ref={dockedGlowRef}
                className={`${styles.frameDockedGlow} ${prefersReducedMotion ? styles.frameDockedGlowActive : ''}`}
                aria-hidden="true"
            />
            <div className={styles.targetFrameInner}>
                <img
                    ref={dockedVRef}
                    src={vPng}
                    alt=""
                    aria-hidden="true"
                    referrerPolicy="no-referrer"
                    className={styles.portraitImg}
                    style={{ opacity: 0 }}
                />
                <img
                    ref={dockedThinkingRef}
                    src={thinkingPng}
                    alt="Armel en train de réfléchir à un projet applicatif"
                    referrerPolicy="no-referrer"
                    className={styles.portraitImg}
                    style={{ opacity: prefersReducedMotion ? 1 : 0 }}
                />
            </div>
        </div>
    );

    return (
        <div ref={rootRef} className={styles.parallaxRoot}>
            <div ref={viewportProbeRef} className={styles.viewportHeightProbe} aria-hidden="true" />
            {/* Full-screen Opening Stage */}
            <div ref={heroStageRef} className={styles.heroStage}>
                <div ref={gridLayerRef} className={styles.heroGridLayer} aria-hidden="true" />
                <div ref={glowLayerRef} className={styles.heroStudioGlow} aria-hidden="true" />

                <div ref={neonFrameRef} className={styles.heroNeonFrame} aria-hidden="true">
                    <span className={`${styles.corner} ${styles.cornerTopLeft}`} />
                    <span className={`${styles.corner} ${styles.cornerTopRight}`} />
                    <span className={`${styles.corner} ${styles.cornerBottomLeft}`} />
                    <span className={`${styles.corner} ${styles.cornerBottomRight}`} />
                </div>

                <div className={styles.heroContentShell}>
                    <div ref={headlineRef} className={styles.heroHeadlineBlock}>
                        <p className={styles.heroKicker}>Portfolio · Ingénieur &amp; Développeur Fullstack</p>
                        <h1 className={styles.heroTitle}>Armel Ranaldi</h1>
                        <p className={styles.heroLead}>
                            Concevoir, architecturer et bâtir des applications modernes, fluides et durables.
                        </p>
                        <p className={styles.heroSubtitle}>
                            De la phase de réflexion et maquettage jusqu’au déploiement, j’associe précision technique, interfaces soignées et pragmatisme produit pour transformer des idées complexes en outils concrets.
                        </p>
                        <p className={styles.heroMeta}>
                            <span>Lille, France</span>
                            <span aria-hidden="true">·</span>
                            <span>Architecture Fullstack</span>
                            <span aria-hidden="true">·</span>
                            <span>React, TypeScript &amp; Spring</span>
                        </p>
                    </div>

                    <div ref={startSlotRef} className={styles.heroPortraitSlot}>
                        {prefersReducedMotion && (
                            <img
                                src={vPng}
                                alt="Armel faisant un signe V"
                                referrerPolicy="no-referrer"
                                className={styles.staticFallbackImg}
                            />
                        )}
                    </div>
                </div>
            </div>

            {/* Fixed flying cutout portrait during scroll transition */}
            {!prefersReducedMotion && (
                <div ref={flyingLayerRef} className={styles.flyingPortraitLayer} aria-hidden="true">
                    <div className={styles.portraitStack}>
                        <img
                            ref={flyingVRef}
                            src={vPng}
                            alt="Photo V avec les doigts (ringard selon ma copine..)"
                            referrerPolicy="no-referrer"
                            className={styles.portraitImg}
                            style={{ opacity: 1 }}
                        />
                        <img
                            ref={flyingThinkingRef}
                            src={thinkingPng}
                            alt="Le penseur originel"
                            referrerPolicy="no-referrer"
                            className={styles.portraitImg}
                            style={{ opacity: 0 }}
                        />
                    </div>
                </div>
            )}

            {/* Presentation Section containing the target frame */}
            {renderPresentation(targetFrameNode)}
        </div>
    );
};

export default HeroParallax;
