/* scroll.js */

import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default class Scroll {
    constructor() {
        this.lenis = new Lenis({
            lerp: 0.08,
            duration: 1.4,
            wheelMultiplier: 0.8,
            smoothWheel: true,
            smoothTouch: false,
        });

        this.init();
    }

    init() {
        // Update ScrollTrigger on Lenis scroll
        this.lenis.on("scroll", ScrollTrigger.update);

        // Main RAF loop
        this.raf = (time) => {
            this.lenis.raf(time * 1000);
        };
        gsap.ticker.add(this.raf);

        gsap.ticker.lagSmoothing(0);

        // Global defaults for ScrollTrigger
        ScrollTrigger.defaults({
            markers: false,
            scroller: window
        });

        // Resize handling
        window.addEventListener("resize", () => {
            this.lenis.resize();
            ScrollTrigger.refresh();
        });
    }

    scrollTo(target) {
        this.lenis.scrollTo(target);
    }

    destroy() {
        this.lenis.destroy();
        ScrollTrigger.killAll();
    }
}