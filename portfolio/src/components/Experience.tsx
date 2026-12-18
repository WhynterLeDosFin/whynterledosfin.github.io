import React, { useEffect, useRef, useState } from 'react';
import {
    motion,
    useReducedMotion,
    useScroll,
    useSpring,
    useTransform,
} from 'framer-motion';
import { MdExpandMore, MdExpandLess } from 'react-icons/md';
import { experiences, type ExperienceData } from '../assets/data/experiences';
import styles from './cssModules/Experience.module.scss';

type DeviceOrientationPermissionAPI = typeof DeviceOrientationEvent & {
    requestPermission?: () => Promise<'granted' | 'denied'>;
};

interface ExperienceItemProps {
    data: ExperienceData;
    index: number;
    isMobile: boolean;
    shouldReduceMotion: boolean | null;
}

const NEON_LINES = [
    { opacity: 0.36 },
    { opacity: 0.5 },
    { opacity: 0.66 },
    { opacity: 0.82 },
    { opacity: 0.96 },
    { opacity: 0.82 },
    { opacity: 0.66 },
    { opacity: 0.5 },
    { opacity: 0.36 },
];

const MIN_TILT_DEG = -24; // Cursor low on screen -> balanced diagonal
const MAX_TILT_DEG = -46; // Cursor high on screen -> slightly steeper diagonal

const clamp = (value: number, min: number, max: number) =>
    Math.max(min, Math.min(max, value));

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

const ExperienceItem: React.FC<ExperienceItemProps> = ({
                                                           data,
                                                           index,
                                                           isMobile,
                                                           shouldReduceMotion,
                                                       }) => {
    const itemRef = useRef<HTMLDivElement>(null);
    const [isFunctionalOpen, setIsFunctionalOpen] = useState(false);
    const [isTechnicalOpen, setIsTechnicalOpen] = useState(false);

    const { scrollYProgress } = useScroll({
        target: itemRef,
        offset: isMobile
            ? ['start 0.94', 'start 0.48']
            : ['start 0.92', 'center 0.58'],
    });

    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 180,
        damping: 26,
        mass: 0.4,
    });

    const xOffset = (index % 2 === 0 ? -1 : 1) * (isMobile ? 16 : 26);
    const itemY = useTransform(smoothProgress, [0, 1], [34, 0]);
    const itemX = useTransform(smoothProgress, [0, 1], [xOffset, 0]);
    const itemScale = useTransform(smoothProgress, [0, 1], [0.96, 1]);
    const itemOpacity = useTransform(smoothProgress, [0, 0.7, 1], [0.42, 0.92, 1]);

    const cardBg = useTransform(
        smoothProgress,
        [0, 0.65, 1],
        ['rgba(255, 255, 255, 0)', 'rgba(96, 165, 250, 0.03)', 'rgba(13, 38, 56, 0.52)']
    );
    const cardBorder = useTransform(
        smoothProgress,
        [0, 0.65, 1],
        ['rgba(79, 124, 255, 0)', 'rgba(79, 124, 255, 0.16)', 'rgba(96, 165, 250, 0.34)']
    );
    const cardShadow = useTransform(
        smoothProgress,
        [0, 0.65, 1],
        [
            '0 0 0 rgba(0, 0, 0, 0)',
            '0 6px 22px -8px rgba(4, 12, 20, 0.35)',
            '0 14px 32px -12px rgba(4, 12, 20, 0.58), 0 0 18px rgba(54, 91, 255, 0.14)',
        ]
    );

    return (
        <motion.div
            ref={itemRef}
            className={`${styles.experienceItem} ${shouldReduceMotion ? styles.experienceItemStatic : ''}`}
            style={
                shouldReduceMotion
                    ? undefined
                    : {
                        y: itemY,
                        x: itemX,
                        scale: itemScale,
                        opacity: itemOpacity,
                        backgroundColor: cardBg,
                        borderColor: cardBorder,
                        boxShadow: cardShadow,
                    }
            }
        >
            <div className={styles.header}>
                <div className={styles.titleWrapper}>
                    <h3 className={styles.title}>{data.title}</h3>
                    <span className={styles.company}> — {data.company}</span>
                </div>
                <span className={styles.period}>{data.period}</span>
            </div>
            <p className={styles.description}>{data.description}</p>

            <div className={styles.extensions}>
                <div className={styles.extension}>
                    <button
                        type="button"
                        className={styles.toggleButton}
                        onClick={() => setIsFunctionalOpen((prev) => !prev)}
                        aria-expanded={isFunctionalOpen}
                    >
                        <span>Compétences fonctionnelles</span>
                        {isFunctionalOpen ? <MdExpandLess size={24} /> : <MdExpandMore size={24} />}
                    </button>
                    <div className={`${styles.skillsList} ${isFunctionalOpen ? styles.open : ''}`}>
                        {data.functionalSkills.map((skill, i) => (
                            <span key={i} className={styles.skillTag}>{skill}</span>
                        ))}
                    </div>
                </div>

                <div className={styles.extension}>
                    <button
                        type="button"
                        className={styles.toggleButton}
                        onClick={() => setIsTechnicalOpen((prev) => !prev)}
                        aria-expanded={isTechnicalOpen}
                    >
                        <span>Compétences techniques</span>
                        {isTechnicalOpen ? <MdExpandLess size={24} /> : <MdExpandMore size={24} />}
                    </button>
                    <div className={`${styles.skillsList} ${isTechnicalOpen ? styles.open : ''}`}>
                        {data.technicalSkills.map((skill, i) => (
                            skill.url ? (
                                <a
                                    key={i}
                                    href={skill.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={`${styles.skillTag} ${styles.link}`}
                                >
                                    {skill.name}
                                </a>
                            ) : (
                                <span key={i} className={styles.skillTag}>{skill.name}</span>
                            )
                        ))}
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

const Experience: React.FC = () => {
    const sectionRef = useRef<HTMLDivElement>(null);
    const linesClusterRef = useRef<HTMLDivElement>(null);
    const shouldReduceMotion = useReducedMotion();

    const [isMobile, setIsMobile] = useState(() =>
        typeof window !== 'undefined' ? window.matchMedia('(max-width: 767px)').matches : false
    );
    const [needsGyroPermission, setNeedsGyroPermission] = useState(false);
    const [gyroActive, setGyroActive] = useState(false);

    useEffect(() => {
        const mq = window.matchMedia('(max-width: 767px)');
        setIsMobile(mq.matches);
        const onChange = (e: MediaQueryListEvent) => setIsMobile(e.matches);
        mq.addEventListener('change', onChange);
        return () => mq.removeEventListener('change', onChange);
    }, []);

    // Detect gyroscope capability & whether iOS Safari requires explicit user-gesture permission
    useEffect(() => {
        if (shouldReduceMotion || typeof window === 'undefined') return;
        const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;
        const DeviceOrientationAPI = window.DeviceOrientationEvent as
            | DeviceOrientationPermissionAPI
            | undefined;

        if (!DeviceOrientationAPI || !isCoarsePointer) return;

        if (typeof DeviceOrientationAPI.requestPermission === 'function') {
            setNeedsGyroPermission(true);
        } else {
            setGyroActive(true);
        }
    }, [shouldReduceMotion]);

    const handleEnableGyro = async () => {
        const DeviceOrientationAPI = window.DeviceOrientationEvent as
            | DeviceOrientationPermissionAPI
            | undefined;
        if (!DeviceOrientationAPI?.requestPermission) return;

        try {
            const result = await DeviceOrientationAPI.requestPermission();
            if (result === 'granted') {
                setGyroActive(true);
                setNeedsGyroPermission(false);
            } else {
                setNeedsGyroPermission(false);
            }
        } catch {
            setNeedsGyroPermission(false);
        }
    };

    // Quantified centered diagonal neon lines: cursor Y / gyro tilts between vertical and horizontal
    useEffect(() => {
        if (shouldReduceMotion) return;

        const target = { screenX: 0.5, screenY: 0.5 };
        const current = { screenX: 0.5, screenY: 0.5 };
        const baseOrientation: { beta: number | null; gamma: number | null } = {
            beta: null,
            gamma: null,
        };
        let hasLiveGyro = false;
        let rafId = 0;
        let isAnimating = false;

        const applyTransforms = () => {
            const cluster = linesClusterRef.current;
            if (!cluster) return;

            // screenY = 0 (top of screen) -> MAX_TILT_DEG (-76deg, steep / almost vertical)
            // screenY = 1 (bottom of screen) -> MIN_TILT_DEG (-6deg, almost horizontal)
            const angleDeg = lerp(MAX_TILT_DEG, MIN_TILT_DEG, current.screenY);
            const shiftX = (current.screenX - 0.5) * 48;
            const shiftY = (current.screenY - 0.5) * 32;

            cluster.style.transform = `translate3d(calc(-50% + ${shiftX.toFixed(2)}px), calc(-50% + ${shiftY.toFixed(2)}px), 0) rotate(${angleDeg.toFixed(2)}deg)`;
        };

        const tick = () => {
            const diffX = target.screenX - current.screenX;
            const diffY = target.screenY - current.screenY;

            current.screenX += diffX * 0.09;
            current.screenY += diffY * 0.09;
            applyTransforms();

            if (Math.abs(diffX) > 0.0005 || Math.abs(diffY) > 0.0005) {
                rafId = requestAnimationFrame(tick);
            } else {
                isAnimating = false;
            }
        };

        const scheduleTick = () => {
            if (!isAnimating) {
                isAnimating = true;
                rafId = requestAnimationFrame(tick);
            }
        };

        const handlePointerMove = (e: PointerEvent) => {
            if (e.pointerType === 'touch' && hasLiveGyro) return;
            const vw = Math.max(1, window.innerWidth);
            const vh = Math.max(1, window.innerHeight);
            target.screenX = clamp(e.clientX / vw, 0, 1);
            target.screenY = clamp(e.clientY / vh, 0, 1);
            scheduleTick();
        };

        const handleDeviceOrientation = (e: DeviceOrientationEvent) => {
            if (e.beta === null || e.gamma === null) return;
            hasLiveGyro = true;

            if (baseOrientation.beta === null || baseOrientation.gamma === null) {
                baseOrientation.beta = e.beta;
                baseOrientation.gamma = e.gamma;
            }

            const deltaGamma = clamp(e.gamma - baseOrientation.gamma, -28, 28);
            const deltaBeta = clamp(e.beta - baseOrientation.beta, -28, 28);

            target.screenX = clamp(0.5 + (deltaGamma / 28) * 0.48, 0.02, 0.98);
            target.screenY = clamp(0.5 + (deltaBeta / 28) * 0.48, 0.02, 0.98);
            scheduleTick();
        };

        const handleScrollFallback = () => {
            if (hasLiveGyro) return;
            const section = sectionRef.current;
            if (!section) return;

            const rect = section.getBoundingClientRect();
            if (rect.height <= 0 || rect.bottom < 0 || rect.top > window.innerHeight) return;

            const progress = clamp((window.innerHeight - rect.top) / (window.innerHeight + rect.height), 0, 1);
            target.screenY = progress;
            scheduleTick();
        };

        applyTransforms();
        window.addEventListener('pointermove', handlePointerMove, { passive: true });
        window.addEventListener('scroll', handleScrollFallback, { passive: true });
        if (gyroActive) {
            window.addEventListener('deviceorientation', handleDeviceOrientation, { passive: true });
        }

        return () => {
            cancelAnimationFrame(rafId);
            window.removeEventListener('pointermove', handlePointerMove);
            window.removeEventListener('scroll', handleScrollFallback);
            window.removeEventListener('deviceorientation', handleDeviceOrientation);
        };
    }, [gyroActive, shouldReduceMotion]);

    return (
        <div ref={sectionRef} className={styles.experienceSection}>
            <div className={styles.neonLinesStage} aria-hidden="true">
                <div ref={linesClusterRef} className={styles.neonLinesCluster}>
                    {NEON_LINES.map((line, idx) => (
                        <span
                            key={idx}
                            className={styles.neonStrand}
                            style={{ opacity: line.opacity }}
                        />
                    ))}
                </div>
            </div>

            {needsGyroPermission && !shouldReduceMotion && (
                <div className={styles.gyroPromptRow}>
                    <button
                        type="button"
                        className={styles.gyroButton}
                        onClick={handleEnableGyro}
                    >
                        Activer l’effet gyroscopique
                    </button>
                </div>
            )}

            <div className={styles.experienceContainer}>
                {experiences.map((exp, index) => (
                    <ExperienceItem
                        key={`${exp.company}-${index}-${isMobile ? 'm' : 'd'}`}
                        data={exp}
                        index={index}
                        isMobile={isMobile}
                        shouldReduceMotion={shouldReduceMotion}
                    />
                ))}
            </div>
        </div>
    );
};

export default Experience;
