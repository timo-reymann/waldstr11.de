tsParticles.load("particles", {
    backgroundMask: {
        enable: true,
        cover: {
            value: {
                r: 253,
                g: 249,
                b: 239
            }
        }
    },
    background: {
        image:
            "linear-gradient(180deg, rgba(253,249,239,1) 0%, rgba(237,242,232,1) 100%)",
        size: "100% 100%",
        repeat: "no-repeat"
    },
    fullScreen: {
        enable: true,
        zIndex: -1
    },
    particles: {
        color: {
            value: ["#74c69d", "#40916c", "#1b4332"]
        },
        move: {
            direction: "bottom",
            enable: true,
            outModes: {
                default: "out"
            },
            size: true,
            speed: {
                min: 1,
                max: 3
            }
        },
        number: {
            value: 400,
            density: {
                enable: true,
                area: 800
            }
        },
        opacity: {
            value: 0.8
        },
        rotate: {
            value: {
                min: 0,
                max: 360
            },
            direction: "random",
            move: true,
            animation: {
                enable: true,
                speed: 60
            }
        },
        tilt: {
            direction: "random",
            enable: true,
            move: true,
            value: {
                min: 0,
                max: 360
            },
            animation: {
                enable: true,
                speed: 60
            }
        },
        shape: {
            type: ["triangle", "circle"]
        },
        size: {
            value: {
                min: 3,
                max: 5
            }
        },
        wobble: {
            distance: 30,
            enable: true,
            move: true,
            speed: {
                min: -15,
                max: 15
            }
        }
    }
});
