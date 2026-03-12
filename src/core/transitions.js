/* transitions.js */
import barba from '@barba/core';
import gsap from 'gsap';
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default class Transitions {
    constructor() {
        this.init();
    }

    init() {
        const self = this;
        // Create wipe overlay
        this.overlay = document.createElement("div");
        this.overlay.className = "page-wipe";
        Object.assign(this.overlay.style, {
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundColor: "#1c1d20",
            zIndex: 10000,
            transform: "translateY(100%)",
            willChange: "transform"
        });
        document.body.appendChild(this.overlay);

        barba.init({
            transitions: [{
                name: 'wipe-transition',
                async leave(data) {
                    const done = this.async();
                    
                    gsap.to(window, { scrollTo: 0, duration: 0 });

                    await gsap.to(self.overlay, {
                        y: "0%",
                        duration: 0.8,
                        ease: "power4.inOut"
                    });

                    done();
                },
                async enter(data) {
                    gsap.set(data.next.container, { autoAlpha: 0 });
                    
                    await gsap.to(self.overlay, {
                        y: "-100%",
                        duration: 0.8,
                        ease: "power4.inOut",
                        onComplete: () => {
                            gsap.set(self.overlay, { y: "100%" });
                        }
                    });

                    gsap.set(data.next.container, { autoAlpha: 1 });
                    ScrollTrigger.refresh();
                }
            }]
        });
    }
}
