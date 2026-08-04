document.addEventListener("DOMContentLoaded", () => {
    const preloader = document.getElementById("preloader");
    const percentText = document.querySelector(".percentage");

    if (!preloader) return;

    // Lock Scroll
    document.body.style.overflow = "hidden";

    gsap.set(".paw-pad", { scale: 0.8, opacity: 0, transformOrigin: "center center" });
    gsap.set(".toe", { scale: 0, opacity: 0, transformOrigin: "center center" });

    // 1. Independent Pulse Animation for Toes
    const toePulse = gsap.to(".toe", {
        scale: 1.15,
        duration: 0.4,
        stagger: 0.1,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        paused: true 
    });

    // 2. Main Timeline
    const tl = gsap.timeline();
    let progressObj = { value: 0 };

    tl.to(".paw-pad", {
        scale: 1,
        opacity: 1,
        duration: 0.2,
        ease: "back.out(1.7)"
    })
    .to(".toe", {
        scale: 1,
        opacity: 1,
        duration: 0.4,
        stagger: 0.1,
        ease: "back.out(2)",
        onComplete: () => {
            toePulse.play(); 
        }
    })

    // Progress Counter Fill
    .to(progressObj, {
        value: 100,
        duration: 2.2,
        ease: "power2.out",
        onUpdate: () => {
            let currentVal = Math.round(progressObj.value);
            if (percentText) {
                percentText.textContent = currentVal < 10 ? `0${currentVal}` : currentVal;
            }
            gsap.set(".progress-bar", { width: `${currentVal}%` });
        }
    }, 0)

    // Fade Out Exit Sequence
    .to(".paw-wrapper", {
        scale: 1.1,
        filter: "drop-shadow(0px 0px 18px #FF9F1C)",
        duration: 0.3,
        ease: "power1.out"
    })
    .to(".preloader-content", {
        opacity: 0,
        y: -30,
        duration: 0.5,
        ease: "power2.in",
        onStart: () => {
            toePulse.kill(); 
        }
    })
    .to("#preloader", {
        opacity: 0,
        duration: 0.7,
        ease: "power2.out",
        onComplete: () => {
            preloader.style.display = "none";
            document.body.style.overflow = "auto";
        }
    });
});

// Registering ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

gsap.utils.toArray(".slice-text").forEach((text) => {
    gsap.fromTo(text,
        {
            y: "110%",
            skewY: 4,
            opacity: 0
        },
        {
            y: "0%",
            skewY: 0,
            opacity: 1,
            duration: 0.4,
            ease: "back.out(1.2)",
            scrollTrigger: {
                trigger: text,
                start: "top 90%",
                end: "bottom 10%",
                toggleActions: "play reverse play reverse"
            }
        }
    );
});



function myfun() {
    var name = document.getElementById('floatingName').value;
    var email = document.getElementById('floatingEmail').value;
    var type = document.getElementById('floatingSelect').value;
    var date = document.getElementById('floatingDate').value;
    var persons = document.getElementById('floatingPersons').value;

    if (name == "" || email == "" || type == "" || date == "" || persons == "") {
        alert("⚠️ Please fill all fields!");
        return;
    }

    if (email.indexOf('@') == -1) {
        alert("⚠️ Please enter a valid email address containing @");
        return;
    }

    alert("🎉 Form was submitted successfully!");
}


function myform() {
    var name = document.getElementById('Name').value;
    var email = document.getElementById('Email').value;
    var subject = document.getElementById('Sub').value;
    var message = document.getElementById('Msg').value;

    if (name == "" || email == "" || subject == "" || message == "") {
        alert("⚠️ Please fill all fields before submitting!");
        return;
    }

    if (email.indexOf('@') == -1) {
        alert("⚠️ Please enter a valid email address with @");
        return;
    }

    alert("Thanks For Contacting! We'll try to reach you out as soon as possible.");
}

