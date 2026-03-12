/* text-reveal.js */
import SplitType from 'split-type';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const initTextReveal = (element) => {
    if (!element) return;

    const split = new SplitType(element, { types: 'lines' });
    
    if (!split.lines || split.lines.length === 0) return;

    split.lines.forEach(line => {
        const wrapper = document.createElement('div');
        wrapper.className = 'line-wrapper';
        wrapper.style.overflow = 'hidden';
        line.parentNode.insertBefore(wrapper, line);
        wrapper.appendChild(line);
        
        // Performance hint
        gsap.set(line, { willChange: "transform" });
    });

    const tl = gsap.timeline({
        scrollTrigger: {
            trigger: element,
            start: 'top 85%',
            once: true
        }
    });

    tl.from(split.lines, {
        yPercent: 105,
        stagger: 0.05,
        duration: 1.2,
        ease: 'expo.out',
        clearProps: "transform"
    });

    return tl;
};
