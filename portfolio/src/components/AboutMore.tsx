import React, { useEffect, useRef, useState } from 'react';
import {
    motion,
    MotionValue,
    useReducedMotion,
    useScroll,
    useSpring,
    useTransform,
} from 'framer-motion';
import { aboutCards, type AboutCardData } from '../assets/data/aboutCards';
import styles from './cssModules/AboutMore.module.scss';

interface HeaderAnimationProps {
    progress: MotionValue<number>;
    shouldReduceMotion: boolean | null;
}

const ColossalHandSvg: React.FC<{ side: 'left' | 'right' }> = ({ side }) => (
    <svg
        viewBox="0 0 96 64"
        className={`${styles.titanHandSvg} ${side === 'right' ? styles.titanHandRight : ''}`}
        aria-hidden="true"
    >
        <g strokeLinecap="round" strokeLinejoin="round">
            {/* Palm & wrist crest behind wall edge */}
            <path
                d="M18 40 C16 24 24 12 48 10 C72 12 80 24 78 40 Z"
                fill="#061523"
                stroke="#4f7cff"
                strokeWidth="2"
            />
            {/* Muscle striations across knuckles */}
            <path
                d="M28 24 Q48 18 68 24 M32 31 Q48 26 64 31"
                fill="none"
                stroke="#60a5fa"
                strokeWidth="1.2"
                opacity="0.7"
            />
            {/* Four colossal splayed fingers gripping over the wall line */}
            <path
                d="M16 32 C12 36 12 50 18 56 C23 58 28 52 28 40 Z"
                fill="#061523"
                stroke="#60a5fa"
                strokeWidth="1.9"
            />
            <path
                d="M30 28 C28 38 28 54 34 60 C39 61 44 55 43 38 Z"
                fill="#061523"
                stroke="#60a5fa"
                strokeWidth="1.9"
            />
            <path
                d="M47 27 C46 38 47 55 53 60 C58 60 62 54 61 36 Z"
                fill="#061523"
                stroke="#60a5fa"
                strokeWidth="1.9"
            />
            <path
                d="M64 30 C64 40 66 53 72 56 C77 56 80 48 78 36 Z"
                fill="#061523"
                stroke="#60a5fa"
                strokeWidth="1.9"
            />
            {/* Finger joint creases */}
            <path
                d="M18 44 H24 M33 46 H40 M50 46 H57 M68 44 H74"
                fill="none"
                stroke="#93c5fd"
                strokeWidth="1.2"
                opacity="0.75"
            />
        </g>
    </svg>
);

const ColossalTitanHeader: React.FC<HeaderAnimationProps> = ({
                                                                 progress,
                                                                 shouldReduceMotion,
                                                             }) => {
    const titanY = useTransform(progress, [0, 0.78, 1], [156, 4, 0]);
    const titanScale = useTransform(progress, [0, 0.85, 1], [0.92, 0.99, 1]);
    const titanOpacity = useTransform(progress, [0, 0.16, 0.42], [0, 0.85, 1]);

    const handsY = useTransform(progress, [0.42, 0.96], [-32, 0]);
    const handsScale = useTransform(progress, [0.42, 0.96], [1.14, 1]);
    const handsOpacity = useTransform(progress, [0.42, 0.68, 0.96], [0, 0.82, 1]);

    const steamY = useTransform(progress, [0.1, 1], [28, -14]);
    const steamOpacity = useTransform(progress, [0.1, 0.5, 1], [0, 0.65, 0.85]);

    return (
        <div className={styles.cardHeader}>
            <div className={styles.animationStage} aria-hidden="true">
                <motion.svg
                    viewBox="0 0 360 190"
                    className={styles.titanSteamSvg}
                    style={
                        shouldReduceMotion
                            ? undefined
                            : { y: steamY, opacity: steamOpacity }
                    }
                >
                    <path
                        d="M52 188 C38 145 64 112 46 72 C34 46 54 22 76 14"
                        fill="none"
                        stroke="rgba(96, 165, 250, 0.42)"
                        strokeWidth="2"
                        strokeLinecap="round"
                    />
                    <path
                        d="M84 190 C70 154 90 128 74 96 C64 76 80 54 96 42"
                        fill="none"
                        stroke="rgba(79, 124, 255, 0.32)"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                    />
                    <path
                        d="M308 188 C322 145 296 112 314 72 C326 46 306 22 284 14"
                        fill="none"
                        stroke="rgba(96, 165, 250, 0.42)"
                        strokeWidth="2"
                        strokeLinecap="round"
                    />
                    <path
                        d="M276 190 C290 154 270 128 286 96 C296 76 280 54 264 42"
                        fill="none"
                        stroke="rgba(79, 124, 255, 0.32)"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                    />
                </motion.svg>

                <motion.svg
                    viewBox="0 0 360 190"
                    className={styles.titanBodySvg}
                    style={
                        shouldReduceMotion
                            ? undefined
                            : {
                                y: titanY,
                                scale: titanScale,
                                opacity: titanOpacity,
                            }
                    }
                >
                    <defs>
                        <radialGradient id="titanAuraGrad" cx="50%" cy="62%" r="48%">
                            <stop offset="0%" stopColor="rgba(79, 124, 255, 0.28)" />
                            <stop offset="60%" stopColor="rgba(54, 91, 255, 0.08)" />
                            <stop offset="100%" stopColor="rgba(4, 12, 20, 0)" />
                        </radialGradient>
                    </defs>

                    <ellipse cx="180" cy="118" rx="140" ry="74" fill="url(#titanAuraGrad)" />

                    <path
                        d="M32 192 C44 154 88 134 134 128 L148 112 L212 112 L226 128 C272 134 316 154 328 192 Z"
                        fill="#061523"
                        stroke="#4f7cff"
                        strokeWidth="2"
                    />
                    <path
                        d="M64 188 C78 160 108 148 138 144 M84 188 C98 168 120 158 146 154 M296 188 C282 160 252 148 222 144 M276 188 C262 168 240 158 214 154"
                        fill="none"
                        stroke="#60a5fa"
                        strokeWidth="1.2"
                        opacity="0.65"
                    />

                    <path
                        d="M138 146 C142 118 144 96 144 82 L216 82 C216 96 218 118 222 146"
                        fill="#061523"
                        stroke="#4f7cff"
                        strokeWidth="2"
                    />
                    <path
                        d="M148 102 C156 128 168 148 176 168 M212 102 C204 128 192 148 184 168 M160 112 C164 132 170 148 174 160 M200 112 C196 132 190 148 186 160"
                        fill="none"
                        stroke="#60a5fa"
                        strokeWidth="1.2"
                        opacity="0.72"
                    />

                    <path
                        d="M142 54 C142 26 158 16 180 16 C202 16 218 26 218 54 C218 70 214 82 208 94 L201 118 C196 128 188 134 180 134 C172 134 164 128 159 118 L152 94 C146 82 142 70 142 54 Z"
                        fill="#071828"
                        stroke="#60a5fa"
                        strokeWidth="2.1"
                    />

                    <path
                        d="M150 36 Q180 28 210 36 M148 44 Q180 37 212 44 M147 68 Q158 76 166 86 M213 68 Q202 76 194 86 M152 78 Q160 84 164 94 M208 78 Q200 84 196 94"
                        fill="none"
                        stroke="#60a5fa"
                        strokeWidth="1.15"
                        opacity="0.72"
                    />

                    <path
                        d="M150 56 Q164 62 175 59 M210 56 Q196 62 185 59"
                        fill="none"
                        stroke="#93c5fd"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                    />
                    <path
                        d="M153 60 L173 63 L170 69 L155 67 Z M207 60 L187 63 L190 69 L205 67 Z"
                        fill="#020810"
                        stroke="#4f7cff"
                        strokeWidth="1.1"
                    />
                    <ellipse cx="163" cy="64.5" rx="4.2" ry="2.2" fill="#dbeafe" />
                    <ellipse cx="197" cy="64.5" rx="4.2" ry="2.2" fill="#dbeafe" />

                    <path
                        d="M175 80 L180 68 L185 80 Z"
                        fill="#020810"
                        stroke="#60a5fa"
                        strokeWidth="1.2"
                    />

                    <path
                        d="M156 92 C164 96 196 96 204 92 L199 114 C192 120 168 120 161 114 Z"
                        fill="#020810"
                        stroke="#60a5fa"
                        strokeWidth="1.4"
                    />
                    <path
                        d="M161 103 Q180 106 199 103 M166 94 V116 M172 95 V117 M180 95 V118 M188 95 V117 M194 94 V116"
                        fill="none"
                        stroke="#93c5fd"
                        strokeWidth="1.25"
                    />
                </motion.svg>
            </div>

            <div className={styles.headerDivider} />

            <motion.div
                className={styles.titanHandsLayer}
                style={
                    shouldReduceMotion
                        ? undefined
                        : { y: handsY, scale: handsScale, opacity: handsOpacity }
                }
                aria-hidden="true"
            >
                <ColossalHandSvg side="left" />
                <ColossalHandSvg side="right" />
            </motion.div>
        </div>
    );
};

const GameControllerHeader: React.FC<HeaderAnimationProps> = ({
                                                                  progress,
                                                                  shouldReduceMotion,
                                                              }) => {
    const controllerRotate = useTransform(progress, [0.1, 0.78], [-24, 360]);
    const controllerScale = useTransform(progress, [0.1, 0.44, 0.78], [0.92, 1.1, 1]);

    return (
        <div className={styles.cardHeader}>
            <div className={`${styles.animationStage} ${styles.controllerStage}`} aria-hidden="true">
                <div className={styles.controllerGlow} />
                <motion.svg
                    viewBox="0 0 240 160"
                    className={styles.controllerSvg}
                    style={
                        shouldReduceMotion
                            ? undefined
                            : { rotate: controllerRotate, scale: controllerScale }
                    }
                >
                    <g strokeLinecap="round" strokeLinejoin="round">
                        <path
                            d="M44 40 C50 28 70 25 84 31"
                            fill="none"
                            stroke="#4f7cff"
                            strokeWidth="2.4"
                        />
                        <path
                            d="M196 40 C190 28 170 25 156 31"
                            fill="none"
                            stroke="#4f7cff"
                            strokeWidth="2.4"
                        />

                        <path
                            d="M72 34 C90 30 150 30 168 34 C192 39 208 60 214 96 C219 124 206 142 188 140 C174 138 164 118 153 110 C145 104 136 102 120 102 C104 102 95 104 87 110 C76 118 66 138 52 140 C34 142 21 124 26 96 C32 60 48 39 72 34 Z"
                            fill="#061523"
                            stroke="#60a5fa"
                            strokeWidth="2.4"
                        />

                        <path
                            d="M75 41 C92 38 148 38 165 41 C184 45 198 62 203 92"
                            fill="none"
                            stroke="#4f7cff"
                            strokeWidth="1.2"
                            opacity="0.45"
                        />

                        <circle
                            cx="68"
                            cy="66"
                            r="15"
                            fill="#030d18"
                            stroke="#4f7cff"
                            strokeWidth="1.8"
                        />
                        <circle
                            cx="68"
                            cy="66"
                            r="9"
                            fill="#091f34"
                            stroke="#93c5fd"
                            strokeWidth="1.6"
                        />

                        <path
                            d="M84 78 H92 V86 H100 V94 H92 V102 H84 V94 H76 V86 H84 Z"
                            fill="#030d18"
                            stroke="#60a5fa"
                            strokeWidth="1.7"
                        />

                        <circle
                            cx="120"
                            cy="68"
                            r="7.5"
                            fill="#030d18"
                            stroke="#93c5fd"
                            strokeWidth="1.6"
                        />
                        <circle cx="120" cy="68" r="2.6" fill="#dbeafe" />
                        <line x1="101" y1="68" x2="107" y2="68" stroke="#60a5fa" strokeWidth="2" />
                        <line x1="133" y1="68" x2="139" y2="68" stroke="#60a5fa" strokeWidth="2" />

                        <circle cx="172" cy="52" r="6" fill="#030d18" stroke="#60a5fa" strokeWidth="1.7" />
                        <circle cx="186" cy="66" r="6" fill="#030d18" stroke="#93c5fd" strokeWidth="1.7" />
                        <circle cx="172" cy="80" r="6" fill="#030d18" stroke="#93c5fd" strokeWidth="1.7" />
                        <circle cx="158" cy="66" r="6" fill="#030d18" stroke="#60a5fa" strokeWidth="1.7" />
                        <circle cx="172" cy="80" r="2.2" fill="#dbeafe" />

                        <circle
                            cx="148"
                            cy="90"
                            r="13"
                            fill="#030d18"
                            stroke="#4f7cff"
                            strokeWidth="1.8"
                        />
                        <circle
                            cx="148"
                            cy="90"
                            r="7.5"
                            fill="#091f34"
                            stroke="#93c5fd"
                            strokeWidth="1.5"
                        />
                    </g>
                </motion.svg>
            </div>

            <div className={styles.headerDivider} />
        </div>
    );
};

const VolleyballHeader: React.FC<HeaderAnimationProps> = ({
                                                              progress,
                                                              shouldReduceMotion,
                                                          }) => {
    const ballY = useTransform(progress, [0, 1], [-24, 14]);
    const ballScale = useTransform(progress, [0, 0.5, 1], [0.44, 0.78, 1.16]);
    const ballRotate = useTransform(progress, [0, 1], [-20, 8]);
    const ballOpacity = useTransform(progress, [0, 0.14, 1], [0.55, 0.92, 1]);

    const handsY = useTransform(progress, [0, 1], [8, 0]);
    const handsScale = useTransform(progress, [0, 1], [0.97, 1.02]);
    const glowOpacity = useTransform(progress, [0, 0.6, 1], [0.28, 0.65, 1]);

    return (
        <div className={styles.cardHeader}>
            <div className={`${styles.animationStage} ${styles.volleyballStage}`} aria-hidden="true">
                <motion.div
                    className={styles.volleyballGlow}
                    style={
                        shouldReduceMotion
                            ? undefined
                            : { opacity: glowOpacity }
                    }
                />

                <motion.svg
                    viewBox="0 0 120 120"
                    className={styles.volleyballSvg}
                    style={
                        shouldReduceMotion
                            ? { y: 12, scale: 1.08 }
                            : {
                                y: ballY,
                                scale: ballScale,
                                rotate: ballRotate,
                                opacity: ballOpacity,
                            }
                    }
                >
                    <defs>
                        <clipPath id="volleyBallClip">
                            <circle cx="60" cy="60" r="44" />
                        </clipPath>
                        <radialGradient id="volleyShade" cx="38%" cy="32%" r="68%">
                            <stop offset="0%" stopColor="#123152" />
                            <stop offset="55%" stopColor="#071829" />
                            <stop offset="100%" stopColor="#030b14" />
                        </radialGradient>
                    </defs>

                    <g clipPath="url(#volleyBallClip)">
                        <circle cx="60" cy="60" r="44" fill="url(#volleyShade)" />

                        <path
                            d="M18 38 C42 20 74 16 102 36 C86 52 54 58 20 52 Z"
                            fill="rgba(54, 91, 255, 0.16)"
                        />
                        <path
                            d="M24 84 C52 96 86 84 104 58 C104 82 88 106 60 106 C42 106 28 96 24 84 Z"
                            fill="rgba(96, 165, 250, 0.12)"
                        />

                        <path
                            d="M16 48 C46 56 80 48 104 30"
                            fill="none"
                            stroke="#60a5fa"
                            strokeWidth="2.1"
                            strokeLinecap="round"
                        />
                        <path
                            d="M24 28 C52 38 78 62 92 98"
                            fill="none"
                            stroke="#4f7cff"
                            strokeWidth="2.1"
                            strokeLinecap="round"
                        />
                        <path
                            d="M66 15 C54 44 48 76 56 106"
                            fill="none"
                            stroke="#93c5fd"
                            strokeWidth="2"
                            strokeLinecap="round"
                        />
                        <path
                            d="M19 78 C46 82 76 74 103 54"
                            fill="none"
                            stroke="#4f7cff"
                            strokeWidth="1.9"
                            strokeLinecap="round"
                        />
                        <path
                            d="M36 99 C58 84 78 64 96 38"
                            fill="none"
                            stroke="#60a5fa"
                            strokeWidth="1.4"
                            opacity="0.72"
                            strokeLinecap="round"
                        />
                    </g>

                    <circle
                        cx="60"
                        cy="60"
                        r="44"
                        fill="none"
                        stroke="#60a5fa"
                        strokeWidth="2.5"
                    />
                    <path
                        d="M32 30 A38 38 0 0 1 78 22"
                        fill="none"
                        stroke="#dbeafe"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        opacity="0.85"
                    />
                </motion.svg>

                <motion.svg
                    viewBox="0 0 360 190"
                    className={styles.setterHandsSvg}
                    style={
                        shouldReduceMotion
                            ? undefined
                            : { y: handsY, scale: handsScale }
                    }
                >
                    <defs>
                        <g id="setterLeftHand" strokeLinecap="round" strokeLinejoin="round">
                            <path
                                d="M-4 194 L30 132 C35 120 35 104 42 88 L58 56 C61 50 66 49 69 52 C72 55 71 61 68 67 L55 94 L78 44 C82 37 88 35 92 38 C96 41 96 48 92 56 L72 95 L98 42 C102 35 109 34 113 38 C117 42 115 49 110 58 L86 104 L118 62 C123 55 129 55 133 59 C136 63 134 70 128 77 L97 118 C94 123 93 130 96 134 C104 127 118 119 131 119 C138 119 143 123 142 129 C141 135 133 138 122 141 C111 144 102 152 96 164 C88 179 78 189 68 194 Z"
                                fill="#061523"
                                stroke="#4f7cff"
                                strokeWidth="2.1"
                            />
                            <path
                                d="M36 128 C40 112 44 96 52 80 L64 56 M79 44 L89 39 C92 39 94 42 93 47 M99 42 L109 38 C112 38 114 42 112 48 M119 63 L128 58 C131 58 133 61 132 66 M102 129 C112 122 124 119 134 121"
                                fill="none"
                                stroke="#93c5fd"
                                strokeWidth="1.6"
                                opacity="0.92"
                            />
                            <path
                                d="M58 102 C67 108 79 113 88 119 M54 124 C66 131 79 137 87 144 M89 152 C92 145 96 140 101 137"
                                fill="none"
                                stroke="#60a5fa"
                                strokeWidth="1.2"
                                opacity="0.58"
                            />
                        </g>
                    </defs>

                    <use href="#setterLeftHand" />
                    <use href="#setterLeftHand" transform="translate(360, 0) scale(-1, 1)" />
                </motion.svg>
            </div>

            <div className={styles.headerDivider} />
        </div>
    );
};

const SocialFestivalHeader: React.FC<HeaderAnimationProps> = ({
                                                                  progress,
                                                                  shouldReduceMotion,
                                                              }) => {
    const leftSpeakerY = useTransform(progress, [0, 0.34], [-185, 0]);
    const leftSpeakerRotate = useTransform(progress, [0, 0.34], [-10, 0]);
    const leftSpeakerOpacity = useTransform(progress, [0, 0.12], [0, 1]);

    const rightSpeakerY = useTransform(progress, [0.03, 0.38], [-185, 0]);
    const rightSpeakerRotate = useTransform(progress, [0.03, 0.38], [10, 0]);
    const rightSpeakerOpacity = useTransform(progress, [0.03, 0.15], [0, 1]);

    const menuY = useTransform(progress, [0.07, 0.44], [-175, 0]);
    const menuRotate = useTransform(progress, [0.07, 0.44], [-14, -2]);
    const menuOpacity = useTransform(progress, [0.07, 0.19], [0, 1]);

    const beerY = useTransform(progress, [0.11, 0.48], [-195, 0]);
    const beerRotate = useTransform(progress, [0.11, 0.48], [11, 0]);
    const beerOpacity = useTransform(progress, [0.11, 0.23], [0, 1]);

    const burgerY = useTransform(progress, [0.15, 0.54], [-190, 0]);
    const burgerRotate = useTransform(progress, [0.15, 0.54], [12, 0]);
    const burgerOpacity = useTransform(progress, [0.15, 0.27], [0, 1]);

    const friesY = useTransform(progress, [0.2, 0.6], [-185, 0]);
    const friesRotate = useTransform(progress, [0.2, 0.6], [-16, 3]);
    const friesOpacity = useTransform(progress, [0.2, 0.32], [0, 1]);

    const wavesOpacity = useTransform(progress, [0.38, 0.66], [0, 0.9]);
    const wavesScale = useTransform(progress, [0.38, 0.66], [0.82, 1]);

    return (
        <div className={styles.cardHeader}>
            <div className={`${styles.animationStage} ${styles.socialStage}`} aria-hidden="true">
                <div className={styles.socialGlow} />

                <div className={styles.socialStageInner}>
                    <motion.svg
                        viewBox="0 0 72 126"
                        className={`${styles.socialDropItem} ${styles.socialSpeakerLeft}`}
                        style={
                            shouldReduceMotion
                                ? undefined
                                : {
                                    y: leftSpeakerY,
                                    rotate: leftSpeakerRotate,
                                    opacity: leftSpeakerOpacity,
                                }
                        }
                    >
                        <g strokeLinecap="round" strokeLinejoin="round">
                            <rect
                                x="6"
                                y="10"
                                width="60"
                                height="114"
                                rx="7"
                                fill="#061523"
                                stroke="#4f7cff"
                                strokeWidth="2.2"
                            />
                            <rect
                                x="12"
                                y="16"
                                width="48"
                                height="102"
                                rx="4"
                                fill="none"
                                stroke="#60a5fa"
                                strokeWidth="1"
                                opacity="0.45"
                            />
                            <circle cx="36" cy="36" r="12" fill="#030d18" stroke="#60a5fa" strokeWidth="1.8" />
                            <circle cx="36" cy="36" r="4.5" fill="#93c5fd" opacity="0.85" />
                            <circle cx="36" cy="82" r="21" fill="#030d18" stroke="#60a5fa" strokeWidth="2" />
                            <circle cx="36" cy="82" r="14" fill="none" stroke="#4f7cff" strokeWidth="1.2" opacity="0.7" />
                            <circle cx="36" cy="82" r="7" fill="#091f34" stroke="#93c5fd" strokeWidth="1.6" />
                            <line x1="22" y1="111" x2="50" y2="111" stroke="#60a5fa" strokeWidth="2.2" />
                        </g>
                    </motion.svg>

                    <motion.svg
                        viewBox="0 0 74 108"
                        className={`${styles.socialDropItem} ${styles.socialMenu}`}
                        style={
                            shouldReduceMotion
                                ? { rotate: -2 }
                                : {
                                    y: menuY,
                                    rotate: menuRotate,
                                    opacity: menuOpacity,
                                }
                        }
                    >
                        <g strokeLinecap="round" strokeLinejoin="round">
                            <path
                                d="M54 20 L66 104 L52 104"
                                fill="#030d18"
                                stroke="#4f7cff"
                                strokeWidth="1.9"
                            />
                            <path
                                d="M10 14 L56 14 L52 105 L6 105 Z"
                                fill="#061523"
                                stroke="#60a5fa"
                                strokeWidth="2.2"
                            />
                            <line x1="17" y1="27" x2="48" y2="27" stroke="#93c5fd" strokeWidth="2.4" />
                            <line x1="15" y1="42" x2="42" y2="42" stroke="#60a5fa" strokeWidth="1.6" />
                            <line x1="45" y1="42" x2="48" y2="42" stroke="#93c5fd" strokeWidth="1.6" />
                            <line x1="14" y1="54" x2="39" y2="54" stroke="#4f7cff" strokeWidth="1.5" />
                            <line x1="44" y1="54" x2="47" y2="54" stroke="#93c5fd" strokeWidth="1.5" />
                            <line x1="13" y1="66" x2="40" y2="66" stroke="#60a5fa" strokeWidth="1.5" />
                            <line x1="43" y1="66" x2="46" y2="66" stroke="#93c5fd" strokeWidth="1.5" />
                            <line x1="12" y1="78" x2="37" y2="78" stroke="#4f7cff" strokeWidth="1.5" />
                            <circle cx="29" cy="92" r="4.5" fill="none" stroke="#93c5fd" strokeWidth="1.4" />
                        </g>
                    </motion.svg>

                    <motion.svg
                        viewBox="0 0 110 88"
                        className={`${styles.socialDropItem} ${styles.socialBurger}`}
                        style={
                            shouldReduceMotion
                                ? undefined
                                : {
                                    y: burgerY,
                                    rotate: burgerRotate,
                                    opacity: burgerOpacity,
                                }
                        }
                    >
                        <g strokeLinecap="round" strokeLinejoin="round">
                            <path
                                d="M16 40 C16 14 94 14 94 40 Z"
                                fill="#071828"
                                stroke="#60a5fa"
                                strokeWidth="2.3"
                            />
                            <ellipse cx="38" cy="24" rx="3" ry="1.5" fill="#93c5fd" />
                            <ellipse cx="56" cy="20" rx="3.2" ry="1.5" fill="#dbeafe" />
                            <ellipse cx="73" cy="25" rx="3" ry="1.5" fill="#93c5fd" />
                            <ellipse cx="48" cy="30" rx="2.8" ry="1.4" fill="#60a5fa" />
                            <ellipse cx="64" cy="31" rx="2.8" ry="1.4" fill="#60a5fa" />

                            <path
                                d="M11 46 Q20 39 29 46 T47 46 T65 46 T83 46 T99 46"
                                fill="none"
                                stroke="#93c5fd"
                                strokeWidth="2.2"
                            />

                            <rect
                                x="13"
                                y="50"
                                width="84"
                                height="15"
                                rx="7.5"
                                fill="#04101c"
                                stroke="#4f7cff"
                                strokeWidth="2.2"
                            />
                            <path
                                d="M28 50 L44 63 L58 50 L74 61 L88 50"
                                fill="none"
                                stroke="#93c5fd"
                                strokeWidth="1.9"
                            />

                            <path
                                d="M16 68 H94 V76 C94 82 88 85 80 85 H30 C22 85 16 82 16 76 Z"
                                fill="#061523"
                                stroke="#60a5fa"
                                strokeWidth="2.2"
                            />
                        </g>
                    </motion.svg>

                    <motion.svg
                        viewBox="0 0 76 104"
                        className={`${styles.socialDropItem} ${styles.socialFries}`}
                        style={
                            shouldReduceMotion
                                ? { rotate: 3 }
                                : {
                                    y: friesY,
                                    rotate: friesRotate,
                                    opacity: friesOpacity,
                                }
                        }
                    >
                        <g strokeLinecap="round" strokeLinejoin="round">
                            <path d="M17 48 L12 18 L20 17 L24 48" fill="#061523" stroke="#93c5fd" strokeWidth="1.8" />
                            <path d="M26 46 L24 10 L32 10 L34 46" fill="#061523" stroke="#60a5fa" strokeWidth="1.8" />
                            <path d="M35 46 L36 6 L44 7 L43 46" fill="#061523" stroke="#93c5fd" strokeWidth="1.9" />
                            <path d="M44 46 L48 12 L56 14 L51 47" fill="#061523" stroke="#60a5fa" strokeWidth="1.8" />
                            <path d="M52 49 L59 20 L66 23 L58 51" fill="#061523" stroke="#93c5fd" strokeWidth="1.8" />
                            <path
                                d="M12 46 Q38 56 64 46 L56 102 H20 Z"
                                fill="#071828"
                                stroke="#4f7cff"
                                strokeWidth="2.2"
                            />
                            <path
                                d="M25 68 Q38 74 51 68"
                                fill="none"
                                stroke="#60a5fa"
                                strokeWidth="1.6"
                                opacity="0.8"
                            />
                        </g>
                    </motion.svg>

                    <motion.svg
                        viewBox="0 0 82 114"
                        className={`${styles.socialDropItem} ${styles.socialBeer}`}
                        style={
                            shouldReduceMotion
                                ? undefined
                                : {
                                    y: beerY,
                                    rotate: beerRotate,
                                    opacity: beerOpacity,
                                }
                        }
                    >
                        <g strokeLinecap="round" strokeLinejoin="round">
                            <path
                                d="M55 44 H65 C71 44 74 49 74 56 V80 C74 87 71 92 65 92 H55"
                                fill="none"
                                stroke="#4f7cff"
                                strokeWidth="2.4"
                            />
                            <path
                                d="M14 34 H55 V103 C55 108 51 111 46 111 H23 C18 111 14 108 14 103 Z"
                                fill="#061523"
                                stroke="#60a5fa"
                                strokeWidth="2.2"
                            />
                            <line x1="25" y1="54" x2="25" y2="99" stroke="#4f7cff" strokeWidth="1.4" opacity="0.65" />
                            <line x1="35" y1="54" x2="35" y2="99" stroke="#60a5fa" strokeWidth="1.4" opacity="0.7" />
                            <line x1="45" y1="54" x2="45" y2="99" stroke="#4f7cff" strokeWidth="1.4" opacity="0.65" />
                            <circle cx="30" cy="70" r="1.7" fill="#93c5fd" />
                            <circle cx="40" cy="84" r="1.4" fill="#dbeafe" />
                            <circle cx="39" cy="60" r="1.6" fill="#93c5fd" />
                            <path
                                d="M11 34 C8 25 14 17 22 19 C25 11 37 9 43 16 C51 13 60 20 57 30 C59 35 56 39 51 39 L47 50 C44 54 40 50 40 44 V39 H17 C13 39 11 37 11 34 Z"
                                fill="#0a223b"
                                stroke="#93c5fd"
                                strokeWidth="2.1"
                            />
                        </g>
                    </motion.svg>

                    <motion.svg
                        viewBox="0 0 72 126"
                        className={`${styles.socialDropItem} ${styles.socialSpeakerRight}`}
                        style={
                            shouldReduceMotion
                                ? undefined
                                : {
                                    y: rightSpeakerY,
                                    rotate: rightSpeakerRotate,
                                    opacity: rightSpeakerOpacity,
                                }
                        }
                    >
                        <g strokeLinecap="round" strokeLinejoin="round">
                            <rect
                                x="6"
                                y="10"
                                width="60"
                                height="114"
                                rx="7"
                                fill="#061523"
                                stroke="#4f7cff"
                                strokeWidth="2.2"
                            />
                            <rect
                                x="12"
                                y="16"
                                width="48"
                                height="102"
                                rx="4"
                                fill="none"
                                stroke="#60a5fa"
                                strokeWidth="1"
                                opacity="0.45"
                            />
                            <circle cx="36" cy="36" r="12" fill="#030d18" stroke="#60a5fa" strokeWidth="1.8" />
                            <circle cx="36" cy="36" r="4.5" fill="#93c5fd" opacity="0.85" />
                            <circle cx="36" cy="82" r="21" fill="#030d18" stroke="#60a5fa" strokeWidth="2" />
                            <circle cx="36" cy="82" r="14" fill="none" stroke="#4f7cff" strokeWidth="1.2" opacity="0.7" />
                            <circle cx="36" cy="82" r="7" fill="#091f34" stroke="#93c5fd" strokeWidth="1.6" />
                            <line x1="22" y1="111" x2="50" y2="111" stroke="#60a5fa" strokeWidth="2.2" />
                        </g>
                    </motion.svg>

                    <motion.svg
                        viewBox="0 0 360 120"
                        className={styles.socialSoundwavesSvg}
                        style={
                            shouldReduceMotion
                                ? undefined
                                : { opacity: wavesOpacity, scale: wavesScale }
                        }
                    >
                        <path
                            d="M18 38 Q30 22 48 20 M14 26 Q32 8 56 8"
                            fill="none"
                            stroke="#93c5fd"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            opacity="0.75"
                        />
                        <path
                            d="M342 38 Q330 22 312 20 M346 26 Q328 8 304 8"
                            fill="none"
                            stroke="#93c5fd"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            opacity="0.75"
                        />
                    </motion.svg>
                </div>
            </div>

            <div className={styles.headerDivider} />
        </div>
    );
};

const DefaultCardHeader: React.FC<HeaderAnimationProps> = ({
                                                               progress,
                                                               shouldReduceMotion,
                                                           }) => {
    const beamX = useTransform(progress, [0, 1], ['-28%', '28%']);
    const beamOpacity = useTransform(progress, [0, 0.35, 1], [0.25, 0.8, 1]);

    return (
        <div className={styles.cardHeader}>
            <div className={styles.animationStage} aria-hidden="true">
                <motion.div
                    className={styles.stageAmbientGlow}
                    style={
                        shouldReduceMotion
                            ? undefined
                            : {
                                x: beamX,
                                opacity: beamOpacity,
                            }
                    }
                />
            </div>

            <div className={styles.headerDivider} />
        </div>
    );
};

interface AboutCardProps {
    card: AboutCardData;
    isMobile: boolean;
    shouldReduceMotion: boolean | null;
}

const AboutCard: React.FC<AboutCardProps> = ({
                                                 card,
                                                 isMobile,
                                                 shouldReduceMotion,
                                             }) => {
    const cardRef = useRef<HTMLElement>(null);

    const { scrollYProgress } = useScroll({
        target: cardRef,
        offset: isMobile
            ? ['start 0.8', 'start 0.36']
            : ['start 0.78', 'center 0.48'],
    });

    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 210,
        damping: 24,
        mass: 0.36,
    });

    const cardY = useTransform(smoothProgress, [0, 1], [28, 0]);
    const cardOpacity = useTransform(smoothProgress, [0, 0.65, 1], [0.45, 0.92, 1]);

    return (
        <motion.article
            ref={cardRef}
            className={styles.aboutCard}
            style={
                shouldReduceMotion
                    ? undefined
                    : {
                        y: cardY,
                        opacity: cardOpacity,
                    }
            }
        >
            {card.id === 'anime-manga' ? (
                <ColossalTitanHeader
                    progress={smoothProgress}
                    shouldReduceMotion={shouldReduceMotion}
                />
            ) : card.id === 'video-games' ? (
                <GameControllerHeader
                    progress={smoothProgress}
                    shouldReduceMotion={shouldReduceMotion}
                />
            ) : card.id === 'sport' ? (
                <VolleyballHeader
                    progress={smoothProgress}
                    shouldReduceMotion={shouldReduceMotion}
                />
            ) : card.id === 'social-festivals' ? (
                <SocialFestivalHeader
                    progress={smoothProgress}
                    shouldReduceMotion={shouldReduceMotion}
                />
            ) : (
                <DefaultCardHeader
                    progress={smoothProgress}
                    shouldReduceMotion={shouldReduceMotion}
                />
            )}

            <div className={styles.cardBody}>
                <h3 className={styles.cardTitle}>{card.title}</h3>
                <p className={styles.cardDescription}>{card.description}</p>
            </div>
        </motion.article>
    );
};

const AboutMore: React.FC = () => {
    const shouldReduceMotion = useReducedMotion();
    const [isMobile, setIsMobile] = useState(() =>
        typeof window !== 'undefined' ? window.matchMedia('(max-width: 767px)').matches : false
    );

    useEffect(() => {
        const mq = window.matchMedia('(max-width: 767px)');
        setIsMobile(mq.matches);
        const onChange = (e: MediaQueryListEvent) => setIsMobile(e.matches);
        mq.addEventListener('change', onChange);
        return () => mq.removeEventListener('change', onChange);
    }, []);

    return (
        <div className={styles.aboutContainer}>
            {aboutCards.map((card) => (
                <AboutCard
                    key={`${card.id}-${isMobile ? 'm' : 'd'}`}
                    card={card}
                    isMobile={isMobile}
                    shouldReduceMotion={shouldReduceMotion}
                />
            ))}
        </div>
    );
};

export default AboutMore;
