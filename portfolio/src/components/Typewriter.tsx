import React, { useEffect, useState } from 'react';
import styles from './cssModules/Typewriter.module.scss';

interface TypewriterProps {
    texts: string[];
    typingSpeed?: number;
    deletingSpeed?: number;
    pauseDuration?: number;
}

export const Typewriter: React.FC<TypewriterProps> = ({
                                                          texts,
                                                          typingSpeed = 120,
                                                          deletingSpeed = 60,
                                                          pauseDuration = 1100,
                                                      }) => {
    const [index, setIndex] = useState(0);
    const [subIndex, setSubIndex] = useState(0);
    const [reverse, setReverse] = useState(false);

    useEffect(() => {
        if (texts.length === 0) return;

        const currentText = texts[index] ?? '';

        if (subIndex >= currentText.length && !reverse) {
            const pauseTimeout = window.setTimeout(() => setReverse(true), pauseDuration);
            return () => window.clearTimeout(pauseTimeout);
        }

        if (subIndex <= 0 && reverse) {
            const nextTimeout = window.setTimeout(() => {
                setReverse(false);
                setIndex((prev) => (prev + 1) % texts.length);
            }, 150);
            return () => window.clearTimeout(nextTimeout);
        }

        const timeout = window.setTimeout(() => {
            setSubIndex((prev) => prev + (reverse ? -1 : 1));
        }, reverse ? deletingSpeed : typingSpeed);

        return () => window.clearTimeout(timeout);
    }, [subIndex, index, reverse, texts, typingSpeed, deletingSpeed, pauseDuration]);

    const currentText = texts[index] ?? '';
    const visibleText = currentText.substring(0, subIndex);

    return (
        <span className={styles.typewriter} aria-live="polite">
      <span className={styles.wrap}>{visibleText}</span>
    </span>
    );
};
