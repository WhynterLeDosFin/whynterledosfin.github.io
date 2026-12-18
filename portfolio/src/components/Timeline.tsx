import React, { useEffect, useRef } from 'react';
import {
    motion,
    useReducedMotion,
    useScroll,
    useTransform,
} from 'framer-motion';
import styles from './cssModules/Timeline.module.scss';

interface TimelineItem {
    diploma: string;
    school: string;
    description: string;
    image: string;
    date: string;
}

interface TimelineProps {
    items: TimelineItem[];
}

interface TimelineRowProps {
    item: TimelineItem;
    isLeft: boolean;
    isMobile: boolean;
    shouldReduceMotion: boolean | null;
}

const TimelineRow: React.FC<TimelineRowProps> = ({ item, isLeft, isMobile, shouldReduceMotion }) => {
    const rowRef = useRef<HTMLDivElement>(null);
    const logoWrapRef = useRef<HTMLDivElement>(null);

    // .left places text left & logo right -> logo enters from right (+offset -> 0)
    // .right places text right & logo left -> logo enters from left (-offset -> 0)
    const offsetDistance = isMobile ? 140 : 180;
    const startOffsetX = isLeft ? offsetDistance : -offsetDistance;

    const { scrollYProgress } = useScroll({
        target: isMobile ? logoWrapRef : rowRef,
        offset: isMobile ? ['start 0.92', 'center 0.52'] : ['start 0.96', 'center 0.62'],
    });

    const logoX = useTransform(scrollYProgress, [0, 1], [startOffsetX, 0]);
    const logoOpacity = useTransform(scrollYProgress, [0, 0.85, 1], [0.1, 0.95, 1]);
    const logoScale = useTransform(scrollYProgress, [0, 1], [0.88, 1]);

    return (
        <div
            ref={rowRef}
            className={`${styles.item} ${isLeft ? styles.left : styles.right}`}
        >
            <div className={styles.content}>
                <p className={styles.diploma}>{item.diploma}</p>
                <p className={styles.school}>{item.school}</p>
                <p className={styles.date}>{item.date}</p>
                <p className={styles.description}>{item.description}</p>
            </div>
            <div ref={logoWrapRef} className={styles.imageWrapper}>
                <motion.img
                    src={item.image}
                    alt={item.diploma}
                    className={styles.logoParallax}
                    style={
                        shouldReduceMotion
                            ? undefined
                            : {
                                x: logoX,
                                opacity: logoOpacity,
                                scale: logoScale,
                            }
                    }
                />
            </div>
            <span className={styles.point}></span>
        </div>
    );
};

export const Timeline: React.FC<TimelineProps> = ({ items }) => {
    const timelineRef = useRef<HTMLDivElement>(null);
    const shouldReduceMotion = useReducedMotion();
    const [isMobile, setIsMobile] = React.useState(() =>
        typeof window !== 'undefined' ? window.matchMedia('(max-width: 767px)').matches : false
    );

    useEffect(() => {
        const mq = window.matchMedia('(max-width: 767px)');
        setIsMobile(mq.matches);
        const onChange = (e: MediaQueryListEvent) => setIsMobile(e.matches);
        mq.addEventListener('change', onChange);
        return () => mq.removeEventListener('change', onChange);
    }, []);

    useEffect(() => {
        const observer = new IntersectionObserver(
            entries => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add(styles.visible);
                    }
                });
            },
            { threshold: 0.1 }
        );

        const elements = timelineRef.current?.querySelectorAll(`.${styles.item}`);
        elements?.forEach(el => observer.observe(el));

        return () => {
            elements?.forEach(el => observer.unobserve(el));
        };
    }, [isMobile]);

    return (
        <div className={styles.timeline} ref={timelineRef}>
            {items.map((item, index) => (
                <TimelineRow
                    key={`${item.school}-${index}-${isMobile ? 'mobile' : 'desktop'}`}
                    item={item}
                    isLeft={index % 2 === 0}
                    isMobile={isMobile}
                    shouldReduceMotion={shouldReduceMotion}
                />
            ))}
        </div>
    );
};
