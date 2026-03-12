/* ProjectRow.js */
import { initHoverFollow } from '../../modules/interactions/hover-follow';
import gsap from "gsap";

export default class ProjectRow {
    constructor(element, cursor, orchestrator, index = 0) {
        this.el = element;
        this.cursor = cursor;
        this.orchestrator = orchestrator;
        this.index = index;
        
        this.init();
    }

    init() {
        this.orchestrator.registerContext(this.el, () => {
            const inner = this.el.querySelector(".row-inner");

            // Initial state
            gsap.set(this.el, { backgroundColor: "transparent" });

            // Reveal animation
            this.orchestrator.createSectionTimeline(this.el, {
                start: "top 90%",
            }).fromTo(this.el, {
                autoAlpha: 0,
                y: 30
            }, {
                autoAlpha: 1,
                y: 0,
                duration: 1,
                ease: "power3.out",
                delay: this.index * 0.05,
                clearProps: "transform"
            });

            // Hover interactions
            const hoverTl = gsap.timeline({ paused: true });
            hoverTl.to(this.el, {
                paddingTop: "60px",
                paddingBottom: "60px",
                backgroundColor: "#fff",
                duration: 0.4,
                ease: "power2.out"
            })
            .to(this.el.querySelectorAll("*"), {
                color: "#000",
                duration: 0.3
            }, 0)
            .to(inner, {
                x: 30,
                duration: 0.4,
                ease: "power2.out"
            }, 0);

            this.el.addEventListener("mouseenter", () => {
                hoverTl.play();
                if (this.cursor) this.cursor.setState("project", "VIEW");
            });

            this.el.addEventListener("mouseleave", () => {
                hoverTl.reverse();
                if (this.cursor) this.cursor.setState("default");
            });
            
            // Image follow interaction
            initHoverFollow(this.el, this.cursor);
        });
    }
}
