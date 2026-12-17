import React, { useEffect, useRef, useState } from 'react';
import {
    motion,
    useMotionValueEvent,
    useReducedMotion,
    useScroll,
    useTransform,
} from 'framer-motion';
import styles from './cssModules/Section.module.scss';

interface SectionProps {
    title: string;
    children: React.ReactNode;
    background: string;
    fontColor: string;
    ambientAccent?: string;
}

interface SectionTitleProps {
    title: string;
    titleParallaxY: ReturnType<typeof useTransform<number, number>>;
    shouldReduceMotion: boolean | null;
}

const SectionTitle: React.FC<SectionTitleProps> = ({
                                                       title,
                                                       titleParallaxY,
                                                       shouldReduceMotion,
                                                   }) => {
    const titleRef = useRef<HTMLParagraphElement>(null);
    const [typedCount, setTypedCount] = useState(() => (shouldReduceMotion ? title.length : 0));

    const { scrollYProgress: titleTypeProgress } = useScroll({
        target: titleRef,
        offset: ['start 0.94', 'start 0.6'],
    });

    useMotionValueEvent(titleTypeProgress, 'change', (latest) => {
        if (shouldReduceMotion) return;
        const clamped = Math.max(0, Math.min(1, latest));
        const nextCount = Math.round(clamped * title.length);
        setTypedCount((prev) => (prev === nextCount ? prev : nextCount));
    });

    useEffect(() => {
        if (shouldReduceMotion) {
            setTypedCount(title.length);
            return;
        }
        const initial = Math.max(0, Math.min(1, titleTypeProgress.get()));
        setTypedCount(Math.round(initial * title.length));
    }, [title, shouldReduceMotion, titleTypeProgress]);

    const visibleTitle = shouldReduceMotion ? title : title.slice(0, typedCount);
    const isFinished = Boolean(shouldReduceMotion) || typedCount >= title.length;
    const showCursor = Boolean(shouldReduceMotion) || typedCount > 0;

    return (
        <motion.div
            style={{ y: shouldReduceMotion ? 0 : titleParallaxY }}
            className={styles.sectionTitleParallax}
        >
            <p
                ref={titleRef}
                className={styles.sectionTitle}
                aria-label={title}
            >
                <span className={styles.titleInner}>
                    <span className={styles.titleSizer} aria-hidden="true">
                        {title}
                    </span>
                    <span className={styles.titleTyped} aria-hidden="true">
                        {visibleTitle}
                        {showCursor && (
                            <span
                                className={`${styles.cursor} ${isFinished ? styles.cursorBlink : ''}`}
                            >
                                |
                            </span>
                        )}
                    </span>
                </span>
            </p>
        </motion.div>
    );
};

export const Section: React.FC<SectionProps> = ({
                                                    title,
                                                    children,
                                                    background,
                                                    fontColor,
                                                    ambientAccent,
                                                }) => {
    const sectionRef = useRef<HTMLElement>(null);
    const shouldReduceMotion = useReducedMotion();

    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ['start end', 'end start'],
    });

    const titleParallaxY = useTransform(scrollYProgress, [0, 1], [16, -16]);
    const backdropParallaxY = useTransform(scrollYProgress, [0, 1], [-36, 36]);

    return (
        <section ref={sectionRef} className={styles.section} style={{ background, color: fontColor }}>
            <motion.div
                aria-hidden="true"
                className={styles.parallaxAmbient}
                style={{
                    y: shouldReduceMotion ? 0 : backdropParallaxY,
                    background: ambientAccent,
                }}
            />
            {title && (
                <SectionTitle
                    title={title}
                    titleParallaxY={titleParallaxY}
                    shouldReduceMotion={shouldReduceMotion}
                />
            )}
            <div className={styles.sectionContent}>
                {children}
            </div>
        </section>
    );
};
