import React, { useLayoutEffect, useRef, useEffect } from 'react'
import useWindowStore from '#store/window.js';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { Draggable } from 'gsap/Draggable';
import clsx from 'clsx';

gsap.registerPlugin(Draggable);

const WindowWrapper = (Component, windowKey) => {
    const Wrapped = (props) => {
        const { focusWindow, windows } = useWindowStore();
        const { isOpen, isMinimized, isMaximized, zIndex } = windows[windowKey];
        const ref = useRef(null);
        const draggableRef = useRef(null);

        // Open animation
        useGSAP(() => {
            const el = ref.current;
            if (!el || !isOpen) return;

            el.style.display = 'block';

            gsap.fromTo(el, 
                { scale: 0.8, opacity: 0, y: 40 }, 
                { scale: 1, opacity: 1, y: 0, duration: 0.4, ease: "power3.out" }
            );

        }, [isOpen]);

        // Minimize animation
        useEffect(() => {
            const el = ref.current;
            if (!el || !isOpen) return;

            if (isMinimized) {
                // Animate to dock (scale down and move to bottom)
                gsap.to(el, {
                    scale: 0.1,
                    opacity: 0,
                    y: window.innerHeight,
                    duration: 0.4,
                    ease: "power2.in",
                    onComplete: () => {
                        el.style.display = 'none';
                    }
                });
            } else {
                // Restore from dock
                el.style.display = 'block';
                gsap.fromTo(el,
                    { scale: 0.1, opacity: 0, y: window.innerHeight },
                    { scale: 1, opacity: 1, y: 0, duration: 0.4, ease: "power2.out" }
                );
            }
        }, [isMinimized, isOpen]);

        // Maximize animation
        useEffect(() => {
            const el = ref.current;
            if (!el || !isOpen || isMinimized) return;

            if (isMaximized) {
                // Disable dragging when maximized
                if (draggableRef.current) {
                    draggableRef.current.disable();
                }
                gsap.to(el, {
                    x: 0,
                    y: 0,
                    duration: 0.3,
                    ease: "power2.out"
                });
            } else {
                // Re-enable dragging when not maximized
                if (draggableRef.current) {
                    draggableRef.current.enable();
                }
            }
        }, [isMaximized, isOpen, isMinimized]);

        // Setup draggable
        useGSAP(() => {
            const el = ref.current;
            if (!el) return;

            const [instance] = Draggable.create(el, { 
                onPress: () => focusWindow(windowKey),
                trigger: el.querySelector('#window-header')
            });
            draggableRef.current = instance;

            return () => instance.kill();
        }, []);

        useLayoutEffect(() => {
            const el = ref.current;
            if (!el) return;

            if (!isOpen || isMinimized) {
                el.style.display = 'none';
            } else {
                el.style.display = 'block';
            }
        }, [isOpen, isMinimized]);

        return (
            <section 
                id={windowKey} 
                ref={ref} 
                style={{ zIndex }} 
                className={clsx('absolute', isMaximized && 'maximized')}
            >
                <Component {...props} />
            </section>
        );
    };

    Wrapped.displayName = `WindowWrapper(${Component.displayName || Component.name || 'Component'})`;

    return Wrapped;
}

export default WindowWrapper;
