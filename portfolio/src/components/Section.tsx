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
}

interface SectionTitleProps {
    title: string;
    titleParallaxY: ReturnType<typeof useTransform<number, number>>;
    shouldReduceMotion: boolean | null;
}

const OUTLINE_LEAD_CHARS = 3;

const SectionTitle: React.FC<SectionTitleProps> = ({
                                                       title,
                                                       titleParallaxY,
                                                       shouldReduceMotion,
                                                   }) => {
    const titleRef = useRef<HTMLParagraphElement>(null);
    const totalSteps = title.length + OUTLINE_LEAD_CHARS;
    const [typedStep, setTypedStep] = useState(() => (shouldReduceMotion ? totalSteps : 0));

    const { scrollYProgress: titleTypeProgress } = useScroll({
        target: titleRef,
        offset: ['start 0.94', 'start 0.6'],
    });

    useMotionValueEvent(titleTypeProgress, 'change', (latest) => {
        if (shouldReduceMotion) return;
        const clamped = Math.max(0, Math.min(1, latest));
        const nextStep = Math.round(clamped * totalSteps);
        setTypedStep((prev) => (prev === nextStep ? prev : nextStep));
    });

    useEffect(() => {
        if (shouldReduceMotion) {
            setTypedStep(totalSteps);
            return;
        }
        const initial = Math.max(0, Math.min(1, titleTypeProgress.get()));
        setTypedStep(Math.round(initial * totalSteps));
    }, [title, totalSteps, shouldReduceMotion, titleTypeProgress]);

    const outlineCount = shouldReduceMotion ? title.length : Math.min(title.length, typedStep);
    const filledCount = shouldReduceMotion
        ? title.length
        : Math.max(0, Math.min(title.length, typedStep - OUTLINE_LEAD_CHARS));
    const visibleChars = title.slice(0, outlineCount).split('');
    const isFinished = Boolean(shouldReduceMotion) || filledCount >= title.length;
    const showCursor = Boolean(shouldReduceMotion) || outlineCount > 0;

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
                        {visibleChars.map((char, idx) => (
                            <span
                                key={idx}
                                className={idx < filledCount ? styles.charFilled : styles.charOutline}
                            >
                                {char}
                            </span>
                        ))}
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
                                                }) => {
    const sectionRef = useRef<HTMLElement>(null);
    const shouldReduceMotion = useReducedMotion();

    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ['start end', 'end start'],
    });

    const titleParallaxY = useTransform(scrollYProgress, [0, 1], [22, -18]);

    return (
        <section ref={sectionRef} className={styles.section} style={{ background, color: fontColor }}>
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
