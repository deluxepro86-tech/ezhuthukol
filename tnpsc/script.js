// ==========================
// LEVEL BUTTONS
// ==========================

const levelButtons = document.querySelectorAll(".level");

levelButtons.forEach(button => {

    button.addEventListener("click", () => {

        const levelName = button.innerText.trim();

        const confirmExam = confirm(
`Ezhuthukol BrainLab

Level : ${levelName}

Rules:

✔ 100 Questions
✔ Pass Mark 80
✔ Negative Marking
✔ Time 3 Hours
✔ Auto Submit

Do you want to continue?`
        );

        if (!confirmExam) return;

        switch(levelName){

            case "EASY":
                window.location.href = "easy.html";
                break;

            case "HARD":
                window.location.href = "hard.html";
                break;

            case "TOUGH":
                window.location.href = "tough.html";
                break;

            case "MASTER":
                window.location.href = "master.html";
                break;

            default:
                alert("Level Not Found");
        }

    });

});

// ==========================
// START EXAM BUTTON
// ==========================

const startBtn = document.querySelector(".start-btn");

if(startBtn){

    startBtn.addEventListener("click",()=>{

        document
        .querySelector(".levels-section")
        .scrollIntoView({

            behavior:"smooth"

        });

    });

}

// ==========================
// ABOUT BUTTON
// ==========================

const aboutBtn = document.querySelector(".about-btn");

if(aboutBtn){

    aboutBtn.addEventListener("click",()=>{

        alert(
`Ezhuthukol BrainLab

• Real OMR Practice
• 100 Questions
• Timer Based Exams
• Negative Marking
• Multi Level Practice

Good Luck 👍`
        );

    });

}

// ==========================
// NAVBAR LINKS
// ==========================

const navLinks =
document.querySelectorAll(".nav-links a");

navLinks.forEach(link=>{

    link.addEventListener("click",(e)=>{

        e.preventDefault();

        const text =
        link.innerText.trim();

        if(text === "Home"){

            window.scrollTo({

                top:0,
                behavior:"smooth"

            });

        }

        if(text === "About"){

            alert(
`Ezhuthukol BrainLab

A professional Ezhuthukol BrainLab practice platform designed for students preparing for competitive exams.`
            );

        }

        if(text === "Levels"){

            document
            .querySelector(".levels-section")
            .scrollIntoView({

                behavior:"smooth"

            });

        }

    });

});

// ==========================
// PAGE LOAD ANIMATION
// ==========================

window.addEventListener("load", () => {

    document.body.classList.add("loaded");

});

const levelCards = document.querySelectorAll(".level");

levelCards.forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.style.transform =
        "translateY(-12px) scale(1.05)";

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform =
        "translateY(0px) scale(1)";

    });

});

console.log("Ezhuthukol BrainLab 🚀");