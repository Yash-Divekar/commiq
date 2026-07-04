/**
 * Use Toolbar Scroll Hook
 * =======================
 * Custom hook for managing toolbar scroll behavior.
 */

'use client';

import { useState, useEffect, useRef, RefObject } from 'react';

interface UseToolbarScrollOptions {
    scrollMode: 'native' | 'buttons' | 'dropdown';
}

interface UseToolbarScrollReturn {
    containerRef: RefObject<HTMLDivElement>;
    hiddenTypes: Set<string>;
    scroll: (direction: 'left' | 'right') => void;
    onWheel: (e: React.WheelEvent) => void;
}

export function useToolbarScroll({ scrollMode }: UseToolbarScrollOptions): UseToolbarScrollReturn {
    const containerRef = useRef<HTMLDivElement>(null);
    const [hiddenTypes, setHiddenTypes] = useState<Set<string>>(new Set());

    // Horizontal Scroll with Mouse Wheel
    const onWheel = (e: React.WheelEvent) => {
        if (containerRef.current && e.deltaY !== 0) {
            if (!e.shiftKey) {
                containerRef.current.scrollLeft += e.deltaY;
            }
        }
    };

    // Scroll handler for 'buttons' mode
    const scroll = (direction: 'left' | 'right') => {
        if (containerRef.current) {
            const amount = 200;
            containerRef.current.scrollBy({
                left: direction === 'left' ? -amount : amount,
                behavior: 'smooth',
            });
        }
    };

    // Intersection Observer for 'dropdown' mode
    useEffect(() => {
        if (scrollMode !== 'dropdown' || !containerRef.current) {
            setHiddenTypes(new Set());
            return;
        }

        const container = containerRef.current;
        const observer = new IntersectionObserver(
            (entries) => {
                setHiddenTypes((prev) => {
                    const next = new Set(prev);
                    entries.forEach((entry) => {
                        const type = entry.target.getAttribute('data-node-type');
                        if (type) {
                            if (entry.isIntersecting) {
                                next.delete(type);
                            } else {
                                next.add(type);
                            }
                        }
                    });
                    return next;
                });
            },
            {
                root: container,
                threshold: 0.99,
                rootMargin: '0px',
            }
        );

        const buttons = container.querySelectorAll('[data-node-type]');
        buttons.forEach((b) => observer.observe(b));

        return () => observer.disconnect();
    }, [scrollMode]);

    return {
        containerRef,
        hiddenTypes,
        scroll,
        onWheel,
    };
}
