import React from 'react'
import { useRef } from 'react'
import { dockApps, locations } from '#constants'
import { Tooltip } from 'react-tooltip';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import useWindowStore from '#store/window.js';
import useLocationStore from '#store/location.js';

const Dock = () => {
  const { openWindow, closeWindow, minimizeWindow, windows } = useWindowStore();
  const { setActiveLocation } = useLocationStore();
  const dockRef = useRef(null);

  useGSAP(() => {
    const dock = dockRef.current;
    if (!dock) return;

    const icons = dock.querySelectorAll('.dock-icon');

    const animateIcons = (mouseX) => {
        const { left } = dock.getBoundingClientRect();

        icons.forEach((icon) => {
            const { left: iconLeft, width: iconWidth } = icon.getBoundingClientRect();
            const center = iconLeft - left + iconWidth / 2;
            const distance = Math.abs(mouseX - center);
            const intensity = Math.exp(-(distance ** 2.5) / 20000);

            gsap.to(icon, {
                scale: 1 + 0.25 * intensity,
                y: -1 * intensity,
                duration: 0.2,
                ease: "power1.out",
            });
        });
    };

    const handleMouseMove = (e) => {
        const { left } = dock.getBoundingClientRect();

        animateIcons(e.clientX - left);
    };

    const resetIcons = () => {
        icons.forEach((icon) => {
            gsap.to(icon, {
                scale: 1,
                y: 0,
                duration: 0.3,
                ease: "power1.out",
            });
        });
    }

    dock.addEventListener("mousemove", handleMouseMove);
    dock.addEventListener("mouseleave", resetIcons);

    return () => {
        dock.removeEventListener("mousemove", handleMouseMove);
        dock.removeEventListener("mouseleave", resetIcons);
    }
  }, []);

  const toggleApp = (app) => {
    // Handle trash/archive specially - toggle finder with trash location
    if (app.id === 'trash') {
        const finderWindow = windows['finder'];
        if (finderWindow?.isOpen && !finderWindow?.isMinimized) {
            closeWindow('finder');
        } else if (finderWindow?.isMinimized) {
            minimizeWindow('finder'); // This will restore it
        } else {
            setActiveLocation(locations.trash);
            openWindow('finder');
        }
        return;
    }

    if (!app.canOpen) return;

    const window = windows[app.id];

    if (!window) {
        console.error(`Window ${app.id} not found`);
        return;
    }
    
    // If window is minimized, restore it
    if (window.isMinimized) {
        minimizeWindow(app.id);
        return;
    }

    // Toggle open/close
    if (window.isOpen) {
        closeWindow(app.id);
    } else {
        openWindow(app.id);
    }
  }

  // Check if a window is open or minimized (to show indicator)
  const getWindowState = (appId) => {
    const window = windows[appId];
    if (!window) return null;
    if (window.isOpen && window.isMinimized) return 'minimized';
    if (window.isOpen) return 'open';
    return null;
  }

  return (
    <section id='dock'>
        <div ref={dockRef} className='dock-container'>
            {dockApps.map(({id, name, icon, canOpen}) => {
                const windowState = getWindowState(id);
                return (
                    <div key={id} className='relative flex flex-col items-center'>
                        <button 
                            type='button' 
                            className='dock-icon' 
                            aria-label={name} 
                            data-tooltip-id="dock-tooltip" 
                            data-tooltip-content={name} 
                            data-tooltip-delay-show={150} 
                            disabled={!canOpen && id !== 'trash'} 
                            onClick={() => toggleApp({id, name, icon, canOpen})}
                        >
                            <img src={`/images/${icon}`} alt={name} loading='lazy' className={canOpen || id === 'trash' ? '' : 'opacity-60'} />
                        </button>
                        {/* Indicator dot for open/minimized windows */}
                        {windowState && (
                            <div className={`dock-indicator ${windowState === 'minimized' ? 'minimized' : ''}`} />
                        )}
                    </div>
                );
            })}
            <Tooltip id="dock-tooltip" place='top' className='tooltip' />
        </div>
    </section>
  )
}

export default Dock;
