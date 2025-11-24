"use client";

import { useState, useEffect, useCallback } from 'react';

export interface ScrollSpyOptions {
    rootMargin?: string;
    threshold?: number | number[];
    updateDelay?: number;
}

/**
 * Hook to implement scroll-spy functionality
 * Observes sections and updates active section based on scroll position
 */
export function useScrollSpy(
    sectionIds: string[],
    options: ScrollSpyOptions = {}
) {
    const {
        rootMargin = '-20% 0px -70% 0px',
        threshold = [0, 0.25, 0.5, 0.75, 1],
        updateDelay = 100
    } = options;

    const [activeSection, setActiveSection] = useState<string>(sectionIds[0] || '');

    useEffect(() => {
        let timeoutId: NodeJS.Timeout;

        const observer = new IntersectionObserver(
            (entries) => {
                // Find the entry with the highest intersection ratio
                const intersectingEntries = entries.filter(entry => entry.isIntersecting);

                if (intersectingEntries.length > 0) {
                    // Sort by intersection ratio and position on screen
                    const topEntry = intersectingEntries.reduce((prev, current) => {
                        if (current.intersectionRatio > prev.intersectionRatio) {
                            return current;
                        }
                        if (current.intersectionRatio === prev.intersectionRatio) {
                            // If same ratio, prefer the one higher on screen
                            return current.boundingClientRect.top < prev.boundingClientRect.top ? current : prev;
                        }
                        return prev;
                    });

                    // Debounce the update
                    if (timeoutId) clearTimeout(timeoutId);
                    timeoutId = setTimeout(() => {
                        setActiveSection(topEntry.target.id);
                    }, updateDelay);
                }
            },
            {
                rootMargin,
                threshold
            }
        );

        // Observe all sections
        const elements = sectionIds
            .map(id => document.getElementById(id))
            .filter((el): el is HTMLElement => el !== null);

        elements.forEach(element => observer.observe(element));

        return () => {
            if (timeoutId) clearTimeout(timeoutId);
            observer.disconnect();
        };
    }, [sectionIds, rootMargin, threshold, updateDelay]);

    // Function to smoothly scroll to a section
    const scrollToSection = useCallback((sectionId: string) => {
        const element = document.getElementById(sectionId);
        if (element) {
            const offset = 100; // Offset for fixed header
            const elementPosition = element.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - offset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });

            // Immediately update active section
            setActiveSection(sectionId);
        }
    }, []);

    return { activeSection, scrollToSection };
}
