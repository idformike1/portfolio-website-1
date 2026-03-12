/* parallax.js */
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export const initParallax = (element, strength = 40) => {
    if (!element) return;

    gsap.set(element, { willChange: "transform" });

    return gsap.fromTo(element, {
        y: -strength
    }, {
        y: strength,
        ease: "none",
        scrollTrigger: {
            trigger: element,
            start: "top bottom",
            end: "bottom top",
            scrub: true
        }
    });
};
