
import { useState, useEffect, useRef } from 'react';

// A custom hook to handle intersection observer logic for individual elements
export const useElementOnScreen = (options: IntersectionObserverInit) => {
    // FIX: Simplified the ref type to HTMLDivElement. The original union type with
    // HTMLAnchorElement was causing type errors as this hook is only used with divs.
    const containerRef = useRef<HTMLDivElement>(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const observer = new IntersectionObserver(([entry]) => {
            if (entry.isIntersecting) {
                setIsVisible(true);
                observer.unobserve(entry.target);
            }
        }, options);

        const currentElement = containerRef.current;
        if (currentElement) {
            observer.observe(currentElement);
        }

        return () => {
            if (currentElement) {
                observer.unobserve(currentElement);
            }
        };
    }, [containerRef, options]);

    return [containerRef, isVisible] as const;
};