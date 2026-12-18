import React, { useEffect, useMemo, useState } from 'react';
import {
    AnimatePresence,
    LayoutGroup,
    motion,
    useReducedMotion,
} from 'framer-motion';
import { MdExpandMore, MdExpandLess } from 'react-icons/md';
import { capacities, type Capacity } from '../assets/data/capacities';
import styles from './cssModules/Capacity.module.scss';

const MAX_INITIAL_SKILLS = 4;

interface CapacityCardProps {
    capacity: Capacity;
    isExpanded: boolean;
    onToggle: (title: string) => void;
    shouldReduceMotion: boolean | null;
}

const estimateCardWeight = (capacity: Capacity, isExpanded: boolean): number => {
    const visibleSkills = isExpanded
        ? capacity.skills
        : capacity.skills.slice(0, MAX_INITIAL_SKILLS);

    const titleLines = capacity.title.length > 26 ? 2 : 1;
    const skillLines = visibleSkills.reduce(
        (sum, skill) => sum + (skill.length > 34 ? 2 : 1),
        0
    );

    const basePaddingAndButton = capacity.skills.length > MAX_INITIAL_SKILLS ? 150 : 110;
    return basePaddingAndButton + titleLines * 32 + skillLines * 34;
};

const getColumnCount = (width: number): number => {
    if (width <= 768) return 1;
    if (width <= 992) return 2;
    return 3;
};

const CapacityCard: React.FC<CapacityCardProps> = ({
                                                       capacity,
                                                       isExpanded,
                                                       onToggle,
                                                       shouldReduceMotion,
                                                   }) => {
    const hasMore = capacity.skills.length > MAX_INITIAL_SKILLS;
    const initialSkills = capacity.skills.slice(0, MAX_INITIAL_SKILLS);
    const extraSkills = capacity.skills.slice(MAX_INITIAL_SKILLS);

    return (
        <motion.div
            layout
            layoutId={`capacity-card-${capacity.title}`}
            transition={
                shouldReduceMotion
                    ? { duration: 0 }
                    : {
                        layout: { duration: 0.42, ease: [0.22, 1, 0.36, 1] },
                    }
            }
            className={`${styles.capacityCard} ${isExpanded ? styles.isExpanded : ''}`}
        >
            <motion.h3 layout="position">{capacity.title}</motion.h3>

            <ul className={styles.skillsList}>
                {initialSkills.map((skill, index) => (
                    <li key={`initial-${index}`}>{skill}</li>
                ))}
            </ul>

            <AnimatePresence initial={false}>
                {isExpanded && hasMore && (
                    <motion.div
                        key="extra-skills"
                        initial={shouldReduceMotion ? false : { opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={shouldReduceMotion ? undefined : { opacity: 0, height: 0 }}
                        transition={
                            shouldReduceMotion
                                ? { duration: 0 }
                                : { duration: 0.32, ease: [0.22, 1, 0.36, 1] }
                        }
                        style={{ overflow: 'hidden' }}
                    >
                        <ul className={`${styles.skillsList} ${styles.extraSkillsList}`}>
                            {extraSkills.map((skill, index) => (
                                <li key={`extra-${index}`}>{skill}</li>
                            ))}
                        </ul>
                    </motion.div>
                )}
            </AnimatePresence>

            {hasMore && (
                <motion.button
                    type="button"
                    layout="position"
                    className={styles.expandButton}
                    onClick={() => onToggle(capacity.title)}
                    aria-expanded={isExpanded}
                >
                    {isExpanded ? (
                        <>
                            Voir moins <MdExpandLess size={22} />
                        </>
                    ) : (
                        <>
                            Voir plus <MdExpandMore size={22} />
                        </>
                    )}
                </motion.button>
            )}
        </motion.div>
    );
};

const Capacities: React.FC = () => {
    const shouldReduceMotion = useReducedMotion();
    const [expandedMap, setExpandedMap] = useState<Record<string, boolean>>({});
    const [columnCount, setColumnCount] = useState<number>(() =>
        typeof window !== 'undefined' ? getColumnCount(window.innerWidth) : 3
    );

    useEffect(() => {
        const handleResize = () => {
            const next = getColumnCount(window.innerWidth);
            setColumnCount((prev) => (prev === next ? prev : next));
        };
        handleResize();
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const handleToggle = (title: string) => {
        setExpandedMap((prev) => ({
            ...prev,
            [title]: !prev[title],
        }));
    };

    // Pack cards dynamically into balanced columns so expanded cards never create lopsided gaps
    const columns = useMemo(() => {
        if (columnCount <= 1) {
            return [capacities];
        }

        const anyExpanded = capacities.some((c) => Boolean(expandedMap[c.title]));

        const ordered = capacities
            .map((capacity, originalIndex) => ({
                capacity,
                originalIndex,
                isExpanded: Boolean(expandedMap[capacity.title]),
                weight: estimateCardWeight(capacity, Boolean(expandedMap[capacity.title])),
            }))
            .sort((a, b) => {
                if (!anyExpanded) {
                    return a.originalIndex - b.originalIndex;
                }
                if (a.isExpanded !== b.isExpanded) {
                    return a.isExpanded ? -1 : 1;
                }
                if (a.isExpanded && b.isExpanded && Math.abs(b.weight - a.weight) > 20) {
                    return b.weight - a.weight;
                }
                return a.originalIndex - b.originalIndex;
            });

        const cols: Capacity[][] = Array.from({ length: columnCount }, () => []);
        const colHeights = new Array<number>(columnCount).fill(0);

        ordered.forEach((item) => {
            let shortestIdx = 0;
            for (let i = 1; i < columnCount; i++) {
                if (colHeights[i] < colHeights[shortestIdx]) {
                    shortestIdx = i;
                }
            }
            cols[shortestIdx].push(item.capacity);
            colHeights[shortestIdx] += item.weight + 24;
        });

        return cols;
    }, [columnCount, expandedMap]);

    return (
        <LayoutGroup>
            <div
                className={styles.capacitiesContainer}
                style={{ '--col-count': columnCount } as React.CSSProperties}
            >
                {columns.map((colItems, colIdx) => (
                    <div key={`col-${colIdx}`} className={styles.masonryColumn}>
                        {colItems.map((capacity) => (
                            <CapacityCard
                                key={capacity.title}
                                capacity={capacity}
                                isExpanded={Boolean(expandedMap[capacity.title])}
                                onToggle={handleToggle}
                                shouldReduceMotion={shouldReduceMotion}
                            />
                        ))}
                    </div>
                ))}
            </div>
        </LayoutGroup>
    );
};

export default Capacities;
