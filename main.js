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

