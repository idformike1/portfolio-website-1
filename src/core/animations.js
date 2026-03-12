/* animations.js */
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default class Animations {
    constructor() {
        this.initRevealAnimations();
    }

    initRevealAnimations() {
        // Global reveal logic could go here
    }

    killAll() {
        ScrollTrigger.getAll().forEach(t => t.kill());
    }
}
