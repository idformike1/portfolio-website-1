/* page-intro.js */

import gsap from "gsap";

/**
 * Global Page Intro Animation
 * Runs once when the site loads.
 * @param {Orchestrator} orchestrator - The motion orchestrator instance
 */
export const initPageIntro = (orchestrator) => {
    const header = document.querySelector("[data-navbar]");

    if (!header) return;

    orchestrator.registerContext(document.body, () => {
        const tl = gsap.timeline({
            defaults: {
                ease: "expo.out",
                duration: 1.5,
            },
        });

        // Initial state
        gsap.set(header, { autoAlpha: 0, y: -20 });

        tl.to(header, {
            autoAlpha: 1,
            y: 0,
            delay: 0.5 // Let the hero portrait start before the navbar drops in
        });
    });
};
