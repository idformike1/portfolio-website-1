/* cursor.js */

import gsap from "gsap";

export default class Cursor {
    constructor() {
        this.el = document.querySelector("#custom-cursor");
        if (!this.el) {
            this.el = document.createElement("div");
            this.el.id = "custom-cursor";
            document.body.appendChild(this.el);
        }

        // Add label element
        this.label = document.createElement("span");
        this.label.className = "cursor-label";
        this.el.appendChild(this.label);

        this.pos = { x: 0, y: 0 };
        this.mouse = { x: 0, y: 0 };
        this.speed = 0.2;
        this.state = "default";

        this.init();
    }

    init() {
        // Initial Styles
        gsap.set(this.el, {
            position: "fixed",
            top: 0,
            left: 0,
            width: 12,
            height: 12,
            backgroundColor: "#fff",
            borderRadius: "50%",
            pointerEvents: "none",
            zIndex: 9999,
            mixBlendMode: "difference",
            xPercent: -50,
            yPercent: -50,
            force3D: true,
            willChange: "transform, width, height, background-color"
        });

        gsap.set(this.label, {
            position: "absolute",
            top: "50%",
            left: "50%",
            xPercent: -50,
            yPercent: -50,
            color: "#000",
            fontSize: "10px",
            fontWeight: "bold",
            autoAlpha: 0,
            whiteSpace: "nowrap"
        });

        window.addEventListener("mousemove", (e) => {
            this.mouse.x = e.clientX;
            this.mouse.y = e.clientY;
        });

        gsap.ticker.add(() => {
            this.pos.x += (this.mouse.x - this.pos.x) * this.speed;
            this.pos.y += (this.mouse.y - this.pos.y) * this.speed;
            
            gsap.set(this.el, {
                x: this.pos.x,
                y: this.pos.y
            });
        });
    }

    /**
     * Set cursor state with transition
     * @param {string} state - 'default', 'link', 'project', 'magnetic'
     * @param {string} text - Optional text for 'project' state
     */
    setState(state, text = "") {
        if (this.state === state && this.label.innerText === text) return;
        this.state = state;

        const tl = gsap.timeline({ overwrite: true });

        switch (state) {
            case "link":
                tl.to(this.el, {
                    width: 60,
                    height: 60,
                    backgroundColor: "#fff",
                    duration: 0.4,
                    ease: "power3.out"
                });
                tl.to(this.label, { autoAlpha: 0, duration: 0.2 }, 0);
                break;
            
            case "project":
                this.label.innerText = text || "VIEW";
                tl.to(this.el, {
                    width: 80,
                    height: 80,
                    backgroundColor: "#fff",
                    duration: 0.4,
                    ease: "power3.out"
                });
                tl.to(this.label, { autoAlpha: 1, color: "#000", duration: 0.3 }, 0.1);
                break;

            case "magnetic":
                tl.to(this.el, {
                    width: 40,
                    height: 40,
                    backgroundColor: "transparent",
                    border: "1px solid #fff",
                    duration: 0.4,
                    ease: "power3.out"
                });
                tl.to(this.label, { autoAlpha: 0, duration: 0.2 }, 0);
                break;

            default:
                tl.to(this.el, {
                    width: 12,
                    height: 12,
                    backgroundColor: "#fff",
                    border: "none",
                    duration: 0.4,
                    ease: "power3.out"
                });
                tl.to(this.label, { autoAlpha: 0, duration: 0.2 }, 0);
                break;
        }
    }
}