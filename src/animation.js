
const animationTimeline = () => {
    // Split wish heading letters
    const textBoxChars = document.getElementsByClassName("hbd-chatbox")[0];
    const hbd = document.getElementsByClassName("wish-heading")[0];

    hbd.innerHTML = `<span>${hbd.innerHTML
        .split("")
        .join("</span><span>")}</span>`;

    const ideaTextTrans = {
        opacity: 0,
        y: -20,
        rotationX: 5,
        skewX: "15deg"
    }

    const ideaTextTransLeave = {
        opacity: 0,
        y: 20,
        rotationY: 5,
        skewX: "-15deg"
    }

    // Animation Timeline
    const tl = new TimelineMax();

    tl.to(".container", 0.6, {
        visibility: "visible"
    })
    .from(".intro-container", 0.7, {
        opacity: 0,
        y: 10
    })
    .from(".intro-message", 0.4, {
        opacity: 0,
        y: 10
    })
    .to(".intro-container",
        0.7,
        {
            opacity: 0,
            y: 10
        },
    "+=3.5")
    .to(".intro-message",
        0.7,
        {
            opacity: 0,
            y: 10
        },
    "-=1")
    .from(".celebration-message", 0.7, {
        opacity: 0,
        y: 10
    })
    .to(".celebration-message",
        0.7,
        {
            opacity: 0,
            y: 10
        },
    "+=3")
    .from(".story-line-1", 0.7, ideaTextTrans)
    .to(".story-line-1", 0.7, ideaTextTransLeave, "+=3.5")
    .from(".story-line-2", 0.7, ideaTextTrans)
    .to(".story-line-2", 0.7, ideaTextTransLeave, "+=4.5")
    .from(".story-line-3", 0.7, ideaTextTrans)
    .to(".story-line-3 strong", 0.5, {
        scale: 1.2,
        x: 10,
        backgroundColor: "rgb(21, 161, 237)",
        color: "#fff",
    }, "+=1.0")
    .to(".story-line-3", 0.7, ideaTextTransLeave, "+=1.5")
    .from(".story-line-4", 0.7, ideaTextTrans)
    .to(".story-line-4", 0.7, ideaTextTransLeave, "+=1.5")
    .from(
        ".story-line-5",
        0.7, {
            rotationX: 15,
            rotationZ: -10,
            skewY: "-5deg",
            y: 50,
            z: 10,
            opacity: 0,
        },
        "+=1.5"
    )
    .to(
        ".story-line-5",
        0.7, {
            scale: 0.2,
            opacity: 0,
        },
        "+=2"
    )
    .staggerFrom(
        ".story-line-6 span",
        0.8, {
            scale: 3,
            opacity: 0,
            rotation: 15,
            ease: Expo.easeOut,
        },
        0.2
    )
    .staggerTo(
        ".story-line-6 span",
        0.8, {
            scale: 3,
            opacity: 0,
            rotation: -15,
            ease: Expo.easeOut,
        },
        0.2,
        "+=1.5"
    )
    .staggerFromTo(
        ".balloons img",
        2.5, {
            opacity: 0.9,
            y: 1400,
        }, {
            opacity: 1,
            y: -1000,
        },
        0.2
    )
    .from(
        ".profile-picture",
        0.5, {
            scale: 3.5,
            opacity: 0,
            x: 25,
            y: -25,
            rotationZ: -45,
        },
        "-=2"
    )
    .from(".hat", 0.5, {
        x: -100,
        y: 350,
        rotation: -180,
        opacity: 0,
    })
    .staggerFrom(
        ".wish-heading span",
        0.7, {
            opacity: 0,
            y: -50,
            // scale: 0.3,
            rotation: 150,
            skewX: "30deg",
            ease: Elastic.easeOut.config(1, 0.5),
        },
        0.1
    )
    .staggerFromTo(
        ".wish-heading span",
        0.7, {
            scale: 1.4,
            rotationY: 150,
        }, {
            scale: 1,
            rotationY: 0,
            color: "#ff69b4",
            ease: Expo.easeOut,
        },
        0.1,
        "party"
    )
    .from(
        ".wish-message h5",
        0.5, {
            opacity: 0,
            y: 10,
            skewX: "-15deg",
        },
        "party"
    )
    .staggerTo(
        ".decorations-container svg",
        1.5, {
            visibility: "visible",
            opacity: 0,
            scale: 80,
            repeat: 3,
            repeatDelay: 1.4,
        },
        0.3
    )
    .to(".profile-container", 0.5, {
        opacity: 0,
        y: 30,
        zIndex: "-1",
    })
    .staggerTo(".outro-container p", 1, ideaTextTrans, 1.2)

    // Restart Animation on click
    const replyBtn = document.getElementById("replay");
    replyBtn.addEventListener("click", () => {
        tl.restart();
    });
}
