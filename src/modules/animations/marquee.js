/* marquee.js */
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export const initMarquee = (element) => {
    if (!element) return;

    const inner = element.querySelector(".marquee-inner");
    if (!inner) return;

    // Duplicate content heavily to ensure we never run out of scrolling space
    const content = inner.innerHTML;
    inner.innerHTML = content + content + content + content;

    gsap.set(inner, { willChange: "transform" });

    // Purely mechanical scroll scrub
    const tl = gsap.to(inner, {
        xPercent: -50,
        ease: "none",
        scrollTrigger: {
            trigger: document.body,
            start: "top top",
            end: "bottom bottom",
            scrub: 1.5
        }
    });

    return tl;
};