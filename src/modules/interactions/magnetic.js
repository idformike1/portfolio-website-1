/* magnetic.js */
import gsap from 'gsap';

export class Magnetic {
    constructor(el, options = {}) {
        this.el = el;
        // Handle inner element for layered physics effect
        this.inner = el.querySelector('div, span') || el;
        this.cursor = options.cursor;
        
        this.init();
    }

    init() {
        this.el.addEventListener("mousemove", (e) => {
            const rect = this.el.getBoundingClientRect();
            const centerX = rect.left + rect.width / 2;
            const centerY = rect.top + rect.height / 2;
            
            const dx = e.clientX - centerX;
            const dy = e.clientY - centerY;
            
            // Outer container movement ratio: 0.4
            gsap.to(this.el, {
                x: dx * 0.4,
                y: dy * 0.4,
                duration: 0.6,
                ease: 'power3.out'
            });

            // Inner text movement ratio: 0.8
            if (this.inner !== this.el) {
                gsap.to(this.inner, {
                    x: dx * 0.8,
                    y: dy * 0.8,
                    duration: 0.6,
                    ease: 'power3.out'
                });
            }
            
            if (this.cursor) this.cursor.setState("magnetic");
        });

        this.el.addEventListener("mouseleave", () => {
            // Elastic snap-back
            gsap.to([this.el, this.inner], {
                x: 0,
                y: 0,
                duration: 0.8,
                ease: 'elastic.out(1, 0.3)'
            });
            
            if (this.cursor) this.cursor.setState("default");
        });
    }
}

export const initMagnetic = (el, cursor) => {
    return new Magnetic(el, { cursor });
};