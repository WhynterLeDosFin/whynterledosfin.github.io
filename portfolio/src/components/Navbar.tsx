import React, { useState, useEffect } from 'react';
import { HiMenu, HiX, HiOutlineDocumentDownload } from 'react-icons/hi';
import { FaGithubSquare, FaLinkedin } from 'react-icons/fa';
import styles from './cssModules/Navbar.module.scss';

interface NavSection {
    href: string;
    id: string;
    label: string;
}

const NAV_SECTIONS: NavSection[] = [
    { href: '#presentation', id: 'presentation', label: 'Présentation' },
    { href: '#CePortfolio', id: 'CePortfolio', label: 'Portfolio' },
    { href: '#formations', id: 'formations', label: 'Formations' },
    { href: '#experiences', id: 'experiences', label: 'Expériences' },
    { href: '#realisations', id: 'realisations', label: 'Réalisations' },
    { href: '#capacities', id: 'capacities', label: 'Compétences' },
    { href: '#contact', id: 'contact', label: 'Contact' },
    { href: '#about', id: 'about', label: 'À propos' },
];

const Navbar: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [activeId, setActiveId] = useState<string>('');

    useEffect(() => {
        const observedElements = NAV_SECTIONS
            .map((section) => document.getElementById(section.id))
            .filter((el): el is HTMLElement => el !== null);

        if (observedElements.length === 0) return;

        const observer = new IntersectionObserver(
            (entries) => {
                const visibleEntries = entries
                    .filter((entry) => entry.isIntersecting)
                    .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

                if (visibleEntries.length > 0) {
                    setActiveId(visibleEntries[0].target.id);
                }
            },
            {
                rootMargin: '-25% 0px -55% 0px',
                threshold: [0.1, 0.35, 0.6],
            }
        );

        observedElements.forEach((el) => observer.observe(el));
        return () => observer.disconnect();
    }, []);

    useEffect(() => {
        if (!isOpen) return;
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === 'Escape') {
                setIsOpen(false);
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [isOpen]);

    const toggleSidebar = () => setIsOpen((prev) => !prev);
    const closeSidebar = () => setIsOpen(false);

    return (
        <>
            <nav
                className={styles.navbarContainer}
                aria-label="Navigation principale"
            >
                <div className={styles.navbarInner}>
                    <span className={styles.neonLeftEdge} aria-hidden="true" />

                    <button
                        type="button"
                        className={styles.burgerBubble}
                        onClick={toggleSidebar}
                        aria-label="Ouvrir le menu de navigation"
                        aria-expanded={isOpen}
                    >
                        <HiMenu size={22} />
                    </button>

                    <span className={styles.neonMobileBridge} aria-hidden="true" />

                    <div className={styles.navbarSections}>
                        {NAV_SECTIONS.map((section, index) => {
                            const isActive = activeId === section.id;
                            return (
                                <React.Fragment key={section.id}>
                                    <a
                                        href={section.href}
                                        className={`${styles.navBubble} ${isActive ? styles.navBubbleActive : ''}`}
                                        aria-current={isActive ? 'location' : undefined}
                                    >
                                        <span className={styles.bubbleLabel}>{section.label}</span>
                                    </a>
                                    {index < NAV_SECTIONS.length - 1 && (
                                        <span className={styles.neonSegment} aria-hidden="true" />
                                    )}
                                </React.Fragment>
                            );
                        })}
                    </div>

                    <span className={styles.neonDesktopBridge} aria-hidden="true" />

                    <div className={styles.navbarNetworks}>
                        <a
                            href="https://linkedin.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.iconBubble}
                            aria-label="Profil LinkedIn"
                            title="LinkedIn"
                        >
                            <FaLinkedin size={26} />
                        </a>
                        <span className={styles.neonIconSegment} aria-hidden="true" />
                        <a
                            href="https://github.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.iconBubble}
                            aria-label="Profil GitHub"
                            title="GitHub"
                        >
                            <FaGithubSquare size={26} />
                        </a>
                        <span className={styles.neonIconSegment} aria-hidden="true" />
                        <a
                            href="/cv-armel-ranaldi.pdf"
                            download="CV_Armel_Ranaldi.pdf"
                            className={`${styles.iconBubble} ${styles.iconBubbleCv}`}
                            aria-label="Télécharger mon CV"
                            title="Télécharger mon CV"
                        >
                            <HiOutlineDocumentDownload size={27} />
                        </a>
                    </div>

                    <span className={styles.neonRightEdge} aria-hidden="true" />
                </div>
            </nav>

            <aside
                className={`${styles.sidebar} ${isOpen ? styles.open : ''}`}
                aria-label="Menu mobile"
                aria-hidden={!isOpen}
            >
                <button
                    type="button"
                    className={styles.closeBubble}
                    onClick={closeSidebar}
                    aria-label="Fermer le menu de navigation"
                >
                    <HiX size={22} />
                </button>

                <div className={styles.sidebarTrack}>
                    {NAV_SECTIONS.map((section, index) => {
                        const isActive = activeId === section.id;
                        return (
                            <React.Fragment key={section.id}>
                                <a
                                    href={section.href}
                                    onClick={closeSidebar}
                                    className={`${styles.sidebarBubble} ${isActive ? styles.navBubbleActive : ''}`}
                                    aria-current={isActive ? 'location' : undefined}
                                >
                                    <span className={styles.bubbleLabel}>{section.label}</span>
                                </a>
                                {index < NAV_SECTIONS.length - 1 && (
                                    <span className={styles.sidebarNeonSegment} aria-hidden="true" />
                                )}
                            </React.Fragment>
                        );
                    })}
                </div>
            </aside>

            {isOpen && <div className={styles.overlay} onClick={closeSidebar} aria-hidden="true" />}
        </>
    );
};

export default Navbar;
