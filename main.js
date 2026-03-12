import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import Scroll from "./src/core/scroll";
import Cursor from "./src/core/cursor";
import Orchestrator from "./src/core/orchestrator";
import Transitions from "./src/core/transitions";

import Navbar from "./src/components/Navbar/Navbar";
import Hero from "./src/components/Hero/Hero";
import ProjectRow from "./src/components/ProjectRow/ProjectRow";
import MagneticButton from "./src/components/MagneticButton/MagneticButton";
import Footer from "./src/components/Footer/Footer";

import { initTextReveal } from "./src/modules/animations/text-reveal";
import { initPageIntro } from "./src/core/page-intro";
import { initParallax } from "./src/modules/animations/parallax";

// Register plugins early
gsap.registerPlugin(ScrollTrigger);

class App {
    constructor() {
        this.init();
    }

    async init() {
        console.log("App Starting...");
        // Global Error Handling for Debugging
        window.onerror = (msg, url, line, col, error) => {
            console.error("App Error:", msg, "at", line, ":", col);
            return false;
        };

        // 1. Wait for fonts with timeout
        if (document.fonts) {
            console.log("Waiting for fonts...");
            try {
                await Promise.race([
                    document.fonts.ready,
                    new Promise(resolve => setTimeout(resolve, 2000))
                ]);
                console.log("Fonts ready (or timed out)");
            } catch (e) {
                console.warn("Font loading error:", e);
            }
        }

        // 2. Initialize engines
        console.log("Initializing engines...");
        this.scroll = new Scroll();
        this.cursor = new Cursor();
        this.orchestrator = new Orchestrator();
        
        try {
            console.log("Initializing transitions...");
            this.transitions = new Transitions();
        } catch (e) {
            console.error("Barba/Transitions failed to load:", e);
        }

        // 3. Initialize components
        console.log("Initializing components...");
        this.initComponents();

        // 4. Global Animations
        console.log("Initializing global animations...");
        this.initGlobalAnimations();

        // 5. Initial Refresh
        console.log("Refreshing orchestrator...");
        this.orchestrator.refresh();

        // 6. Run Page Intro Animation
        console.log("Running page intro...");
        initPageIntro(this.orchestrator);

        // 7. Final stability refresh
        window.addEventListener('load', () => {
            setTimeout(() => {
                this.orchestrator.refresh();
                console.log("Final layout refresh complete");
            }, 500);
        });

        console.log("Portfolio Fully Initialized");
    }

    initGlobalAnimations() {
        // Text Reveal
        document.querySelectorAll("[data-reveal-text]").forEach((el) => {
            this.orchestrator.registerContext(el, () => {
                initTextReveal(el);
            });
        });

        // Parallax
        document.querySelectorAll("[data-parallax]").forEach((el) => {
            const strength = parseFloat(el.dataset.parallax) || 40;
            initParallax(el, strength);
        });
    }

    initComponents() {
        // Navbar
        const navbar = document.querySelector("[data-navbar]");
        if (navbar) new Navbar(navbar, this.cursor, this.orchestrator);

        // Hero
        const hero = document.querySelector("[data-hero]");
        if (hero) new Hero(hero, this.orchestrator);

        // Project rows
        const rows = document.querySelectorAll("[data-project-row]");
        rows.forEach((row, index) => {
            new ProjectRow(row, this.cursor, this.orchestrator, index);
        });

        // Magnetic buttons
        document.querySelectorAll("[data-magnetic]").forEach((btn) => {
            new MagneticButton(btn, this.cursor);
        });

        // Footer
        const footer = document.querySelector("[data-footer]");
        if (footer) new Footer(footer, this.cursor, this.orchestrator);
    }
}

// Boot application
window.addEventListener("DOMContentLoaded", () => {
    new App();
});