/* Hero.js */
import { initMarquee } from "../../modules/animations/marquee";
import gsap from "gsap";

export default class Hero {
    constructor(element, orchestrator) {
        this.el = element;
        this.orchestrator = orchestrator;
        this.marquee = this.el.querySelector(".hero-marquee");

        this.init();
    }

    init() {
        this.orchestrator.registerContext(this.el, () => {
            gsap.set(this.el, { willChange: "transform, opacity" });

            if (this.marquee) {
                this.marqueeInstance = initMarquee(this.marquee);
            }

            const media = this.el.querySelector(".hero-media");
            const marqueeInner = this.el.querySelector(".marquee-inner");

            const tl = this.orchestrator.createSectionTimeline(this.el, {});

            // t1: Hero portrait reveal
            if (media) {
                gsap.set(media, { autoAlpha: 0, scale: 0.95 });
                tl.to(media, {
                    autoAlpha: 1,
                    scale: 1,
                    duration: 1.5,
                    ease: "power3.out"
                }, "t1");
            }

            // t2: Title stagger
            if (marqueeInner) {
                gsap.set(marqueeInner, { yPercent: 100 });
                tl.to(marqueeInner, {
                    yPercent: 0,
                    duration: 1.2,
                    ease: "expo.out"
                }, "t2-=0.5");
            }
        });
    }

    destroy() {
        if (this.marqueeInstance && this.marqueeInstance.kill) {
            this.marqueeInstance.kill();
        }
    }
}