/* Footer.js */
import { initMagnetic } from '../../modules/interactions/magnetic';
import gsap from "gsap";

export default class Footer {
    constructor(element, cursor, orchestrator) {
        this.el = element;
        this.cursor = cursor;
        this.orchestrator = orchestrator;
        this.init();
    }

    init() {
        this.orchestrator.registerContext(this.el, () => {
            const links = this.el.querySelectorAll('.footer-socials a');
            const cta = this.el.querySelector('.footer-cta');
            const content = this.el.querySelector('.footer-content');

            // Apply magnetic to links
            links.forEach(link => {
                initMagnetic(link, this.cursor);
            });

            // Footer reveal animation
            const tl = this.orchestrator.createSectionTimeline(this.el, {}, {
                start: "top 90%",
            });

            if (content) gsap.set(content, { willChange: "transform, opacity" });
            if (cta) gsap.set(cta, { willChange: "transform, opacity" });
            if (links.length > 0) gsap.set(links, { willChange: "opacity" });

            tl.from(content, {
                y: 30,
                autoAlpha: 0,
                duration: 1,
                ease: "power2.out"
            })
            .from(cta, {
                y: 40,
                autoAlpha: 0,
                duration: 1,
                ease: "power2.out"
            }, "-=0.6")
            .from(links, {
                autoAlpha: 0,
                y: 10,
                stagger: 0.1,
                duration: 0.8,
                ease: "power2.out",
                clearProps: "all"
            }, "-=0.4");
        });
    }
}
