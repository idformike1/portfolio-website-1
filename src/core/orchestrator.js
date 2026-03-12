/* orchestrator.js */

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Central Motion Orchestrator
 * Coordinates all animations, manages GSAP contexts, and handles lifecycle/cleanup.
 */
export default class Orchestrator {
    constructor() {
        this.contexts = [];
        this.timelines = [];
        
        console.log("Motion Orchestrator initialized");
    }

    /**
     * Create a GSAP context for a component or section.
     * This allows for easy cleanup of all animations within that context.
     * @param {Element} scope - The element scope for the context
     * @param {Function} func - The function where animations are defined
     * @returns {gsap.Context}
     */
    registerContext(scope, func) {
        const ctx = gsap.context(func, scope);
        this.contexts.push(ctx);
        return ctx;
    }

    /**
     * Explicitly register a timeline for tracking and cleanup.
     * @param {gsap.core.Timeline} timeline 
     */
    register(timeline) {
        this.timelines.push(timeline);
        return timeline;
    }

    /**
     * Create a standardized section timeline with ScrollTrigger and sequential choreography.
     * @param {Element} element - The trigger element
     * @param {Object} vars - Additional GSAP timeline vars
     * @param {Object} scrollVars - Additional ScrollTrigger vars
     * @returns {gsap.core.Timeline}
     */
    createSectionTimeline(element, vars = {}, scrollVars = {}) {
        const tl = gsap.timeline({
            ...vars,
            scrollTrigger: {
                trigger: element,
                start: "top 85%",
                ...scrollVars,
            },
        });

        // Auto-choreography for common internal elements
        const headline = element.querySelector('[data-choreograph="headline"]');
        const divider = element.querySelector('[data-choreograph="divider"]');
        const content = element.querySelector('[data-choreograph="content"]');

        if (headline || divider || content) {
            if (headline) {
                tl.from(headline, {
                    y: 40,
                    autoAlpha: 0,
                    duration: 1,
                    ease: "power4.out"
                });
            }
            if (divider) {
                tl.from(divider, {
                    scaleX: 0,
                    duration: 1,
                    ease: "power2.inOut",
                    transformOrigin: "left"
                }, headline ? "-=0.6" : 0);
            }
            if (content) {
                tl.from(content, {
                    y: 20,
                    autoAlpha: 0,
                    duration: 0.8,
                    ease: "power3.out"
                }, "-=0.4");
            }
        }
        
        this.register(tl);
        return tl;
    }

    /**
     * Refresh all ScrollTrigger instances.
     * Should be called after DOM mutations or component mounting.
     */
    refresh() {
        ScrollTrigger.refresh();
    }

    /**
     * Cleanup all animations and ScrollTriggers.
     * Essential for page transitions.
     */
    killAll() {
        // Revert all contexts
        this.contexts.forEach((ctx) => ctx.revert());
        this.contexts = [];
        
        // Kill all tracked timelines
        this.timelines.forEach((tl) => {
            if (tl.scrollTrigger) tl.scrollTrigger.kill();
            tl.kill();
        });
        this.timelines = [];
        
        // Final catch-all for any untracked ScrollTriggers
        ScrollTrigger.getAll().forEach((st) => st.kill());
        
        console.log("Motion Orchestrator: All animations and ScrollTriggers killed and reverted");
    }
}
