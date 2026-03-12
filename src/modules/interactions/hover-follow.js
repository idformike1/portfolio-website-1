import gsap from "gsap";

export const initHoverFollow = (row, cursor) => {
    if (!row) return;

    // Check if global preview exists, if not create it
    let preview = document.querySelector(".project-preview");
    let img;
    
    if (!preview) {
        preview = document.createElement("div");
        preview.classList.add("project-preview");
        img = document.createElement("img");
        preview.appendChild(img);
        document.body.appendChild(preview);
    } else {
        img = preview.querySelector("img");
        if (!img) {
            img = document.createElement("img");
            preview.appendChild(img);
        }
    }

    // Performance hints and initial state
    gsap.set(preview, { 
        willChange: "transform, opacity, filter", 
        autoAlpha: 0, 
        scale: 0.6,
        filter: "blur(20px)"
    });

    // Setup movement tracking once
    if (!window._hoverFollowInit) {
        window._hoverFollowInit = true;
        
        const pos = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
        const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
        const vel = { x: 0, y: 0 };

        window.addEventListener("mousemove", (e) => {
            target.x = e.clientX;
            target.y = e.clientY;
        });

        const quickX = gsap.quickSetter(preview, "x", "px");
        const quickY = gsap.quickSetter(preview, "y", "px");
        const quickRot = gsap.quickSetter(preview, "rotation", "deg");

        // Center element permanently
        gsap.set(preview, { xPercent: -50, yPercent: -50, transformOrigin: "center center" });

        gsap.ticker.add(() => {
            // GSAP Delta ratio scaling for frame-independent lerp
            const dt = 1.0 - Math.pow(1.0 - 0.1, gsap.ticker.deltaRatio());

            const dx = target.x - pos.x;
            const dy = target.y - pos.y;
            
            pos.x += dx * dt;
            pos.y += dy * dt;

            vel.x = dx;
            vel.y = dy;

            // Subtle rotation based on horizontal velocity
            const rotation = gsap.utils.clamp(-15, 15, vel.x * 0.05);

            quickX(pos.x);
            quickY(pos.y);
            quickRot(rotation);
        });
    }

    const imgPath = row.dataset.projectImg;

    const onEnter = () => {
        if (img && imgPath) {
            if (img.src !== imgPath) img.src = imgPath;
        }

        gsap.to(preview, {
            autoAlpha: 1,
            scale: 1,
            filter: "blur(0px)",
            duration: 0.6,
            ease: "power4.out",
            overwrite: true
        });

        if (cursor && cursor.setState) cursor.setState("project", "VIEW");
    };

    const onLeave = () => {
        gsap.to(preview, {
            autoAlpha: 0,
            scale: 0.6,
            filter: "blur(20px)",
            duration: 0.6,
            ease: "power4.in",
            overwrite: true
        });

        if (cursor && cursor.setState) cursor.setState("default");
    };

    row.addEventListener("mouseenter", onEnter);
    row.addEventListener("mouseleave", onLeave);

    return { onEnter, onLeave };
};