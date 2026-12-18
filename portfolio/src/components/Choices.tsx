import React, { useEffect, useRef, useState } from "react";
import {techChoices as techs, type PortfolioChoices as Tech} from "../assets/data/portfolioChoices";
import styles from "./cssModules/Choices.module.scss";

const gradients = {
    sass: (
        <radialGradient id="grad-sass" cx="50%" cy="50%" r="60%">
            <stop offset="0%" stopColor="rgba(205, 102, 154, 1)" />
            <stop offset="10%" stopColor="rgba(205, 102, 154, 1)" />
            <stop offset="50%" stopColor="rgba(0, 120, 207, 1)" />
            <stop offset="100%" stopColor="rgba(0, 218, 252, 1)" />
        </radialGradient>
    ),
    react: (
        <linearGradient id="grad-react" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(0, 218, 252, 1)" />
            <stop offset="10%" stopColor="rgba(0, 218, 252, 1)" />
            <stop offset="55%" stopColor="rgba(205, 102, 154, 1)" />
            <stop offset="100%" stopColor="rgba(0, 120, 207, 1)" />
        </linearGradient>
    ),
    ts: (
        <linearGradient id="grad-ts" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(0, 218, 252, 1)" />
            <stop offset="45%" stopColor="rgba(205, 102, 154, 1)" />
            <stop offset="90%" stopColor="rgba(0, 120, 207, 1)" />
            <stop offset="100%" stopColor="rgba(0, 120, 207, 1)" />
        </linearGradient>
    ),
};

type TextPhase = "out" | "enter" | "in";

const SCRAMBLE_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789/<>#*";

const scrambleString = (target: string, keepCount: number): string =>
    target
        .split("")
        .map((ch, idx) => {
            if (ch === " ") return " ";
            if (idx < keepCount) return ch;
            return SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
        })
        .join("");

const Choices: React.FC = () => {
    const [selectedTech, setSelectedTech] = useState<Tech | null>(null);
    const [mountedTech, setMountedTech] = useState<Tech | null>(null);
    const [displayedTech, setDisplayedTech] = useState<Tech | null>(null);
    const [textPhase, setTextPhase] = useState<TextPhase>("in");
    const [scrambledTitle, setScrambledTitle] = useState<string>("");

    const infoRef = useRef<HTMLDivElement | null>(null);
    const prevMountedRef = useRef<boolean>(false);
    const displayedTechRef = useRef<Tech | null>(null);
    const timersRef = useRef<number[]>([]);
    const rafsRef = useRef<number[]>([]);
    const scrambleRafRef = useRef<number | null>(null);

    const setDisplayed = (tech: Tech | null) => {
        displayedTechRef.current = tech;
        setDisplayedTech(tech);
    };

    const clearAsync = () => {
        timersRef.current.forEach((id) => window.clearTimeout(id));
        timersRef.current = [];
        rafsRef.current.forEach((id) => window.cancelAnimationFrame(id));
        rafsRef.current = [];
        if (scrambleRafRef.current !== null) {
            window.cancelAnimationFrame(scrambleRafRef.current);
            scrambleRafRef.current = null;
        }
    };

    const runTitleScramble = (targetName: string, direction: "in" | "out", durationMs: number) => {
        if (scrambleRafRef.current !== null) {
            window.cancelAnimationFrame(scrambleRafRef.current);
            scrambleRafRef.current = null;
        }

        const start = performance.now();
        const len = targetName.length;

        const tick = (now: number) => {
            const t = Math.min(1, (now - start) / durationMs);
            if (direction === "in") {
                const keep = Math.floor(t * len);
                setScrambledTitle(scrambleString(targetName, keep));
                if (t < 1) {
                    scrambleRafRef.current = window.requestAnimationFrame(tick);
                } else {
                    setScrambledTitle(targetName);
                    scrambleRafRef.current = null;
                }
            } else {
                const keep = Math.max(0, Math.ceil((1 - t) * len));
                setScrambledTitle(scrambleString(targetName, keep));
                if (t < 1) {
                    scrambleRafRef.current = window.requestAnimationFrame(tick);
                } else {
                    scrambleRafRef.current = null;
                }
            }
        };

        scrambleRafRef.current = window.requestAnimationFrame(tick);
    };

    useEffect(() => {
        const el = infoRef.current;
        if (!el) return;

        clearAsync();

        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const TRANS = reduceMotion ? "none" : "max-height 600ms ease, opacity 450ms ease";
        el.style.overflow = "hidden";
        el.style.transition = TRANS;

        if (mountedTech) {
            if (!prevMountedRef.current) {
                // Closed -> Open
                setDisplayed(mountedTech);

                if (reduceMotion) {
                    setTextPhase("in");
                    setScrambledTitle(mountedTech.name);
                    el.style.maxHeight = "none";
                    el.style.opacity = "1";
                } else {
                    setTextPhase("enter");
                    setScrambledTitle(scrambleString(mountedTech.name, 0));
                    el.style.transition = "none";
                    el.style.maxHeight = "0px";
                    el.style.opacity = "0";

                    const r1 = window.requestAnimationFrame(() => {
                        const r2 = window.requestAnimationFrame(() => {
                            el.style.transition = TRANS;
                            el.style.maxHeight = `${el.scrollHeight}px`;
                            el.style.opacity = "1";
                            setTextPhase("in");
                            runTitleScramble(mountedTech.name, "in", 460);

                            const unlockTimer = window.setTimeout(() => {
                                el.style.maxHeight = "none";
                            }, 620);
                            timersRef.current.push(unlockTimer);
                        });
                        rafsRef.current.push(r2);
                    });
                    rafsRef.current.push(r1);
                }
            } else {
                // Open Tech A -> Open Tech B (synchronized blur + scramble morph)
                if (reduceMotion) {
                    setDisplayed(mountedTech);
                    setTextPhase("in");
                    setScrambledTitle(mountedTech.name);
                    el.style.maxHeight = "none";
                    el.style.opacity = "1";
                } else {
                    const currentHeight = el.scrollHeight;
                    el.style.transition = "none";
                    el.style.maxHeight = `${currentHeight}px`;
                    el.style.opacity = "1";

                    setTextPhase("out");
                    if (displayedTechRef.current) {
                        runTitleScramble(displayedTechRef.current.name, "out", 280);
                    }

                    const swapTimer = window.setTimeout(() => {
                        setDisplayed(mountedTech);
                        setTextPhase("enter");
                        setScrambledTitle(scrambleString(mountedTech.name, 0));

                        const r1 = window.requestAnimationFrame(() => {
                            const r2 = window.requestAnimationFrame(() => {
                                el.style.transition = TRANS;
                                el.style.maxHeight = `${el.scrollHeight}px`;
                                setTextPhase("in");
                                runTitleScramble(mountedTech.name, "in", 480);

                                const unlockTimer = window.setTimeout(() => {
                                    el.style.maxHeight = "none";
                                }, 620);
                                timersRef.current.push(unlockTimer);
                            });
                            rafsRef.current.push(r2);
                        });
                        rafsRef.current.push(r1);
                    }, 300);

                    timersRef.current.push(swapTimer);
                }
            }
        } else {
            // Open -> Closed
            if (reduceMotion) {
                setDisplayed(null);
                setTextPhase("in");
                el.style.maxHeight = "0px";
                el.style.opacity = "0";
            } else {
                setTextPhase("out");
                if (displayedTechRef.current) {
                    runTitleScramble(displayedTechRef.current.name, "out", 240);
                }

                const current = el.scrollHeight;
                el.style.transition = "none";
                el.style.maxHeight = `${current}px`;
                void el.offsetHeight;
                el.style.transition = TRANS;
                el.style.opacity = "0";
                el.style.maxHeight = "0px";

                const closeTimer = window.setTimeout(() => {
                    setDisplayed(null);
                }, 620);
                timersRef.current.push(closeTimer);
            }
        }

        prevMountedRef.current = !!mountedTech;

        return () => {
            clearAsync();
        };
    }, [mountedTech]);

    const handleClick = (tech: Tech) => {
        if (selectedTech?.id === tech.id) {
            setSelectedTech(null);
            setMountedTech(null);
            return;
        }

        setSelectedTech(tech);
        setMountedTech(tech);
    };

    const innerPhaseClass =
        textPhase === "out"
            ? styles.blurOut
            : textPhase === "enter"
                ? styles.blurEnter
                : styles.blurIn;

    return (
        <div className={styles.choices}>
            <div className={`${styles.wrapper} ${mountedTech ? styles.isOpen : ""}`}>
                <svg
                    className={`${styles.fluidMask} ${mountedTech ? styles.open : styles.close}`}
                    viewBox="0 0 1500 600"
                    preserveAspectRatio="xMidYMid meet"
                    aria-hidden={!mountedTech}
                >
                    <defs>
                        <clipPath id="blobClip">
                            <path d="M 233.567 481.833 C 278.954 373.6 61.5 524.12 26.8865 508.999 C -7.72703 493.878 -9.17035 410.978 26.8864 324.766 C 62.7154 239.098 165.453 134.435 248.583 149.449 C 278.702 154.889 273.118 152.425 296 169.499 C 305.602 177.26 309.095 193.109 320.155 198.348 C 434.171 252.355 732.5 156.813 753.386 47.2653 C 774.273 -62.2822 967.5 43 998.5 149.499 C 1029.5 255.999 1119 154.049 1133.5 217.549 C 1148 281.049 1502 47.2653 1436 177.999 C 1370 308.732 1432.22 364.742 1337.5 429.999 C 1242.78 495.255 1100.5 564.499 1133.5 382.499 C 1166.5 200.499 613.5 570.499 565 429.999 C 516.5 289.499 515.677 429.999 454.5 429.999 C 393.323 429.999 464.168 503.635 430 514.499 C 376.211 531.6 188.181 590.066 233.567 481.833 Z" />
                        </clipPath>

                        {gradients.sass}
                        {gradients.react}
                        {gradients.ts}
                    </defs>

                    {techs.map((t: Tech) => (
                        <rect
                            key={t.id}
                            width="100%"
                            height="100%"
                            clipPath="url(#blobClip)"
                            fill={`url(#grad-${t.id})`}
                            className={`${styles.gradientRect} ${mountedTech?.id === t.id ? styles.visible : ""}`}
                        />
                    ))}
                </svg>

                <div className={styles.bubblesWrapper}>
                    {techs.map((tech: Tech) => (
                        <div
                            key={tech.id}
                            className={`${styles.bubble} ${selectedTech?.id === tech.id ? styles.active : ""}`}
                            onClick={() => handleClick(tech)}
                            role="button"
                            aria-pressed={selectedTech?.id === tech.id}
                        >
                            <img src={tech.logo} alt={tech.name} referrerPolicy="no-referrer" />
                        </div>
                    ))}
                </div>
            </div>

            <div ref={infoRef} className={styles.techInfo} aria-hidden={!displayedTech}>
                <div className={`${styles.techInner} ${innerPhaseClass}`}>
                    {displayedTech ? (
                        <>
                            <h1 aria-label={displayedTech.name}>{scrambledTitle || displayedTech.name}</h1>
                            <h3>Présentation</h3>
                            <p>{displayedTech.presentation}</p>
                            <h3>Pourquoi ?</h3>
                            <p>{displayedTech.why}</p>
                        </>
                    ) : null}
                </div>
            </div>
        </div>
    );
};

export default Choices;
