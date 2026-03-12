/* Navbar.js */
import { initMagnetic } from '../../modules/interactions/magnetic';
import gsap from "gsap";

export default class Navbar {
    constructor(element, cursor, orchestrator) {
        this.el = element;
        this.cursor = cursor;
        this.orchestrator = orchestrator;
        this.burger = this.el.querySelector('.nav-burger');
        this.overlay = document.querySelector('.overlay-menu');
        this.isOpen = false;
        
        this.init();
    }

    init() {
        this.orchestrator.registerContext(this.el, () => {
            const links = this.el.querySelectorAll('.nav-links a, .nav-logo, .nav-burger');
            
            gsap.set(links, { willChange: "transform, opacity" });
            
            // Phase 8: Mobile - Disable cursor on touch devices
            const isTouch = (('ontouchstart' in window) || (navigator.maxTouchPoints > 0) || (navigator.msMaxTouchPoints > 0));
            if (isTouch) {
                const cursorEl = document.getElementById('custom-cursor');
                if (cursorEl) cursorEl.style.display = 'none';
            } else {
                links.forEach(link => {
                    initMagnetic(link, this.cursor);
                });
            }

            // Burger Menu Logic
            if (this.burger && this.overlay) {
                gsap.set(this.overlay, { yPercent: -100 });
                
                this.burger.addEventListener('click', () => {
                    this.isOpen = !this.isOpen;
                    this.burger.classList.toggle('is-active', this.isOpen);
                    
                    if (this.isOpen) {
                        gsap.to(this.overlay, { yPercent: 0, duration: 1.2, ease: "expo.inOut" });
                        // Optionally disable body scroll
                        document.body.style.overflow = "hidden";
                    } else {
                        gsap.to(this.overlay, { yPercent: -100, duration: 1.2, ease: "expo.inOut" });
                        document.body.style.overflow = "";
                    }
                });
            }
        });
    }
}
