import React from 'react'
import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

const FONT_WEIGHTS = {
    title: {
        min: 400,
        max: 900,
        default: 400,
    },
    subtitle: {
        min: 100,
        max: 400,
        default: 100,
    },
}


const renderTest = (text, className, baseWeight = 400) => {
    return [...text].map((char, index) => (
        <span key={index} className={className} style={{ fontVariationSettings: `'wght' ${baseWeight}` }}>
            {char === ' ' ? '\u00A0' : char}
        </span>
    ))
}

const setUpTextHover = (container, type) => {
    if (!container) return () => {};

    const letters = container.querySelectorAll('span');
    const {min, max, default: base} = FONT_WEIGHTS[type]

    const animateLetter = (letter, weight, duration = 0.25) => {
        gsap.to(letter, {
            fontVariationSettings: `'wght' ${weight}`,
            duration,
            ease: "power2.out",
        });
    };

    const handleMouseMove = (e) => {
        const { left } = container.getBoundingClientRect();
        const mouseX = e.clientX - left;

        letters.forEach((letter) => {
            const { left: l, width: w } = letter.getBoundingClientRect();
            const distance = Math.abs(mouseX - (l - left + w / 2));
            const intensity = Math.exp(-(distance ** 2) / 20000);

            animateLetter(letter, min + (max - min) * intensity);
        });
    }

    const handleMouseLeave = () => {
        letters.forEach((letter) => {
            animateLetter(letter, base, 0.3);
        });
    }

    container.addEventListener("mousemove", handleMouseMove);
    container.addEventListener("mouseleave", handleMouseLeave);

    return () => {
        container.removeEventListener("mousemove", handleMouseMove);
        container.removeEventListener("mouseleave", handleMouseLeave);
    }
}

const Welcome = () => {
    const titleRef = useRef(null);
    const subtitleRef = useRef(null);

    useGSAP(() => {
        const titleCleanup = setUpTextHover(titleRef.current, "title");
        const subtitleCleanup = setUpTextHover(subtitleRef.current, "subtitle");

        return () => {
            titleCleanup?.();
            subtitleCleanup?.();
        }
    }, []);

  return (
    <section id="welcome">
        <p ref={subtitleRef}>{renderTest("Hi, I'm Dylan! Welcome to my", "text-3xl font-georama", 100)}</p>
        <h1 ref={titleRef} className="mt-7">{renderTest("Portfolio", "text-9xl italic font-georama")}</h1>

        <div className="small-screen">
            <p>This Portfolio is desgined for desktop/tabled screens only.</p>
        </div>
    </section>
  )
}

export default Welcome